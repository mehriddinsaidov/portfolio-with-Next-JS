const LIMITS = { name: 100, phone: 20, message: 3000 };
// Digits with optional leading +, spaces, dashes and brackets; 7 to 15 digits in total.
const PHONE_RE = /^\+?[\d\s()-]+$/;
const digitCount = (s) => s.replace(/\D/g, "").length;

// Simple in-memory rate limit: max 3 messages per IP per 10 minutes.
// Best-effort only: on serverless each instance keeps its own counter.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map();

function recentHits(ip) {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    hits.set(ip, recent);
    return recent;
}

const isRateLimited = (ip) => recentHits(ip).length >= MAX_PER_WINDOW;

// Only messages that really reached Telegram count towards the limit,
// so failed attempts (bad config, Telegram down) don't lock the sender out.
const recordHit = (ip) => recentHits(ip).push(Date.now());

function fail(error, status) {
    return Response.json({ success: false, error }, { status });
}

export async function POST(req) {
    let body;
    try {
        body = await req.json();
    } catch {
        return fail("invalid_json", 400);
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !phone || !message) return fail("missing_fields", 400);
    if (!PHONE_RE.test(phone) || digitCount(phone) < 7 || digitCount(phone) > 15) return fail("invalid_phone", 400);
    if (name.length > LIMITS.name || phone.length > LIMITS.phone || message.length > LIMITS.message) {
        return fail("too_long", 400);
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) return fail("rate_limited", 429);

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chat_id = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chat_id) {
        console.error("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
        return fail("server_misconfigured", 500);
    }

    const lang = ["tg", "ru", "en"].includes(body?.lang) ? body.lang : "?";
    const text = `Name: ${name}\nPhone: ${phone}\nLanguage: ${lang}\nMessage: ${message}`;

    try {
        const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id, text }),
        });
        if (!tg.ok) {
            console.error("Telegram API error:", tg.status, await tg.text());
            return fail("telegram_error", 502);
        }
    } catch (err) {
        console.error("Telegram request failed:", err);
        return fail("telegram_unreachable", 502);
    }

    recordHit(ip);
    return Response.json({ success: true });
}

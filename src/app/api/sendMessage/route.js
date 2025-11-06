export async function POST(req) {
    const body = await req.json();
    const { name, email, message } = body;

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chat_id = process.env.TELEGRAM_CHAT_ID;

    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id, text }),
    });

    return Response.json({ success: true });
}

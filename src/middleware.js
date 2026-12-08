import { NextResponse } from "next/server";
import { locales, defaultLocale } from "./i18n/config";

// Pick the best supported language from the browser's Accept-Language header.
function detectLocale(request) {
    const header = request.headers.get("accept-language") || "";
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
        })
        .sort((a, b) => b.q - a.q);
    for (const { lang } of preferred) {
        if (locales.includes(lang)) return lang;
    }
    return defaultLocale;
}

export function middleware(request) {
    const { pathname } = request.nextUrl;
    const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
    if (hasLocale) return;

    const url = request.nextUrl.clone();
    url.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // Skip API routes, Next internals and any file with an extension (icons, sitemap, robots, images).
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};

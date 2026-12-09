'use client'
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import logo from '../../assets/logo.svg'
import { locales, localeNames } from "@/i18n/config"

const sections = ["home", "about", "projects", "contact"]

const LanguageSwitcher = ({ lang, label }) => (
    <div className="flex items-center gap-0.5 rounded-full glass p-1" role="group" aria-label={label}>
        {locales.map((l) => (
            // Client-side navigation: only the text changes, no full page reload, scroll position kept
            <Link key={l} href={`/${l}`} hrefLang={l} lang={l} scroll={false} prefetch
                aria-label={localeNames[l]}
                aria-current={l === lang ? "true" : undefined}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-all duration-300 ${l === lang
                    ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-snow shadow-md shadow-violet-500/30"
                    : "text-zinc-400 hover:text-white"}`}>
                {l === "tg" ? "tj" : l}
            </Link>
        ))}
    </div>
)

// Light / dark switch. Both icons are rendered and CSS shows the right one,
// so the server HTML matches whatever theme the inline script picked.
const ThemeToggle = ({ label }) => {
    const toggle = (e) => {
        const root = document.documentElement
        const next = !root.classList.contains("light")
        const apply = () => {
            root.classList.toggle("light", next)
            try { localStorage.setItem("theme", next ? "light" : "dark") } catch { }
        }
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!document.startViewTransition || reduce) return apply()
        // the new theme grows as a circle out of the button
        const r = e.currentTarget.getBoundingClientRect()
        root.style.setProperty("--tx", `${r.left + r.width / 2}px`)
        root.style.setProperty("--ty", `${r.top + r.height / 2}px`)
        document.startViewTransition(apply)
    }

    return (
        <button type="button" onClick={toggle} aria-label={label} title={label}
            className="grid place-items-center h-10 w-10 shrink-0 rounded-full glass text-zinc-200 hover:text-white transition-colors">
            {/* moon in dark mode */}
            <svg className="h-5 w-5 light:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
            </svg>
            {/* sun in light mode */}
            <svg className="h-5 w-5 hidden light:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    )
}

// Round "back to top" button, bottom-right; its ring fills as the page is scrolled.
const RING = 2 * Math.PI * 22
const BackToTop = ({ show, progress, label }) => (
    <a href="#home" aria-label={label} title={label} tabIndex={show ? 0 : -1}
        className={`group fixed bottom-5 right-5 sm:bottom-8 sm:right-8 grid place-items-center h-12 w-12 sm:h-14 sm:w-14 rounded-full border border-white/10 bg-surface/80 backdrop-blur-xl text-zinc-200 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.7)] transition-all duration-500 ease-out hover:text-white hover:-translate-y-1 hover:shadow-[0_12px_32px_-8px_rgba(139,92,246,0.6)] ${show
            ? "opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 translate-y-4 scale-90"}`}>
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <defs>
                <linearGradient id="top-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#6366f1" />
                    <stop offset=".5" stopColor="#a855f7" />
                    <stop offset="1" stopColor="#ec4899" />
                </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            <circle cx="24" cy="24" r="22" fill="none" stroke="url(#top-ring)" strokeWidth="2" strokeLinecap="round"
                strokeDasharray={RING} strokeDashoffset={RING * (1 - progress)} />
        </svg>
        <svg className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5M5 12l7-7 7 7" />
        </svg>
    </a>
)

export const Navbar =({ t, lang }) => {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [progress, setProgress] = useState(0)
    const [showTop, setShowTop] = useState(false)
    const [active, setActive] = useState("home")

    // Pill state, back-to-top visibility and scroll progress
    useEffect(() => {
        let frame = 0
        const onScroll = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const max = document.documentElement.scrollHeight - window.innerHeight
                setScrolled(window.scrollY > 20)
                setShowTop(window.scrollY > window.innerHeight * 0.6)
                setProgress(max > 0 ? window.scrollY / max : 0)
            })
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener("scroll", onScroll)
        }
    }, [])

    // Highlight the section currently in view
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        )
        sections.forEach((id) => {
            const el = document.getElementById(id)
            if (el) io.observe(el)
        })
        return () => io.disconnect()
    }, [])

    return (
        <nav className={`fixed top-0 inset-x-0 z-50 flex justify-center transition-[padding] duration-500 ease-out ${scrolled ? "px-3 pt-3 sm:pt-4" : "px-0 pt-0"}`}>
            {/* The bar: full-width and transparent at the top, a floating glass pill once the page is scrolled */}
            <div className={`relative w-full transition-all duration-500 ease-out ${scrolled
                ? "max-w-4xl rounded-full border border-white/10 bg-surface/70 backdrop-blur-xl shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6),0_0_0_1px_rgba(139,92,246,0.08)] pl-5 pr-2 sm:pl-6"
                : "max-w-[80rem] rounded-none border border-transparent bg-transparent px-4 sm:px-6 lg:px-8"}`}>
                <div className={`flex justify-between items-center gap-3 transition-all duration-500 ${scrolled ? "h-14" : "h-20"}`}>
                    <a href="#home" aria-label="Mehriddin Saidov" className="flex items-center shrink-0">
                        <Image src={logo} alt="Mehriddin Saidov" width={90} height={90} priority
                            className={`h-auto light:invert transition-all duration-500 ${scrolled ? "w-[64px]" : "w-[90px]"}`} />
                    </a>

                    <div className="hidden md:flex items-center gap-1">
                        {sections.map((s) => (
                            <a key={s} href={`#${s}`}
                                aria-current={active === s ? "true" : undefined}
                                className={`relative isolate whitespace-nowrap px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${active === s ? "text-white" : "text-zinc-400 hover:text-white"}`}>
                                {active === s && <span className="absolute inset-0 -z-10 rounded-full bg-white/10 border border-white/10" aria-hidden="true" />}
                                {t[s]}
                            </a>
                        ))}
                        <div className={`flex items-center gap-2 transition-all duration-500 ${scrolled ? "ml-2" : "ml-4"}`}>
                            <LanguageSwitcher lang={lang} label={t.language} />
                            <ThemeToggle label={t.theme} />
                        </div>
                    </div>

                    <div className="md:hidden flex items-center gap-1.5">
                        <LanguageSwitcher lang={lang} label={t.language} />
                        <ThemeToggle label={t.theme} />
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? t.closeMenu : t.openMenu}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            className="grid place-items-center h-10 w-10 rounded-full glass text-zinc-200 hover:text-white">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile menu: a floating card under the bar */}
                <div id="mobile-menu"
                    className={`md:hidden absolute left-0 right-0 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-surface/90 backdrop-blur-xl shadow-2xl shadow-black/50 transition-all duration-300 ${open
                        ? "opacity-100 scale-100 translate-y-0"
                        : "pointer-events-none opacity-0 scale-95 -translate-y-2"} ${scrolled ? "" : "mx-4"}`}>
                    <div className="p-2 space-y-1">
                        {sections.map((s) => (
                            <a key={s} href={`#${s}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                                className={`block px-4 py-3 rounded-2xl text-base font-medium transition-colors ${active === s ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5 hover:text-white"}`}>
                                {t[s]}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <BackToTop show={showTop} progress={progress} label={t.backToTop} />
        </nav>
    )
}

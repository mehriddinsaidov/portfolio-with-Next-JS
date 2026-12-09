import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { SITE_URL, locales, defaultLocale, ogLocales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Only /tg, /ru and /en exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang).meta;

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "Mehriddin Saidov",
    title: t.title,
    description: t.description,
    keywords: ["Mehriddin Saidov", ...t.keywords, "React", "Next.js", "Tailwind CSS", "Portfolio"],
    authors: [{ name: "Mehriddin Saidov" }],
    // hreflang links: tell Google the three pages are translations of each other.
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    verification: {
      google: "CqG0SbNbqHE1HLvUYweObAi7ydDQw13wbdMnvEP7CmU", // Google meta tag verification
    },
    openGraph: {
      title: t.ogTitle,
      description: t.ogDescription,
      url: `${SITE_URL}/${lang}`,
      siteName: "Mehriddin Saidov",
      images: [
        {
          url: `${SITE_URL}/logo.png`,
          width: 800,
          height: 600,
          alt: "Mehriddin Saidov Portfolio Logo",
        },
      ],
      type: "website",
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
    },
  };
}

const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';if(t==='light')d.classList.add('light')}catch(e){}})()`;

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  // Structured data: tells Google the site name (instead of "Vercel") and who it belongs to.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Mehriddin Saidov",
      alternateName: ["Mehriddin Saidov Portfolio", "Меҳриддин Саидов", "Мехриддин Саидов"],
      // Google reads the site name from the home page, so point at the domain root, not /tg
      url: `${SITE_URL}/`,
      inLanguage: lang,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Mehriddin Saidov",
      jobTitle: "Frontend Developer",
      url: `${SITE_URL}/${lang}`,
      address: { "@type": "PostalAddress", addressLocality: "Dushanbe", addressCountry: "TJ" },
      sameAs: [
        "https://github.com/mehriddinsaidov",
        "https://www.linkedin.com/in/mehriddinsaidov",
        "https://t.me/mehriddinsaidov",
      ],
    },
  ];

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={montserrat.className}>
        {/* Before first paint: mark that JS runs (scroll-reveal only hides content when it can show it again)
            and apply the saved theme, or the system one on the first visit, so the page never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

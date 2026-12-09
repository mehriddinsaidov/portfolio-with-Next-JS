/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://mehriddin-portfolio.vercel.app',
    generateRobotsTxt: true,
    changefreq: 'monthly',
    priority: 0.7,
    sitemapSize: 5000,
    outDir: 'public',

    // Барои саҳифаҳои махсус
    transform: async (config, path) => {
        // Саҳифаи асосӣ бо се забон: /tg, /ru, /en (бо пайвандҳои hreflang байни онҳо)
        const langs = ['tg', 'ru', 'en']
        if (langs.some((l) => path === `/${l}`)) {
            return {
                loc: path,
                changefreq: 'monthly',
                priority: 1.0,
                lastmod: new Date().toISOString(),
                alternateRefs: [
                    ...langs.map((l) => ({ href: `${config.siteUrl}/${l}`, hreflang: l, hrefIsAbsolute: true })),
                    { href: `${config.siteUrl}/tg`, hreflang: 'x-default', hrefIsAbsolute: true },
                ],
            }
        }

        // Барои саҳифаи дигар
        return {
            loc: path,
            changefreq: config.changefreq,
            priority: config.priority,
            lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
        }
    },

    // Истисно кардани саҳифаҳое, ки набояд дар sitemap бошанд
    exclude: ['/admin', '/private', '/api/*', '/icon.svg', '/icon1.png', '/apple-icon.png', '/favicon.ico'],

    // Барои сайти Next.js
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin', '/api/'],
            },
        ],
    },
}
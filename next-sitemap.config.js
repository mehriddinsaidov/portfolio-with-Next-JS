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
        // Барои саҳифаи асосӣ
        if (path === '/') {
            return {
                loc: path,
                changefreq: 'monthly',
                priority: 1.0,
                lastmod: new Date().toISOString(),
            }
        }

        // Барои саҳифаи лоиҳаҳо
        if (path === '/projects') {
            return {
                loc: path,
                changefreq: 'monthly',
                priority: 0.9,
                lastmod: new Date().toISOString(),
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
    exclude: ['/admin', '/private', '/api/*'],

    // Барои сайти Next.js
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin', '/api/'],
            },
        ],
        additionalSitemaps: [
            'https://mehriddin-portfolio.vercel.app/sitemap.xml',
        ],
    },
}
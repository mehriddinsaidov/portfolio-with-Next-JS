import Image from 'next/image'
import SectionTitle from './SectionTitle'
import { ArrowRightIcon, GitHubIcon, projectIcons } from './Icons'
import gameNightShot from '@/assets/projects/game-night.png'

const featured = {
    live: 'https://game-nigth.vercel.app',
    repo: 'https://github.com/mehriddinsaidov/game-nigth',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'MQTT', 'Real-time', 'i18n'],
}

// Large card on top of the section: a real, live project with a screenshot in a browser frame.
const FeaturedProject = ({ t }) => (
    <article data-reveal className="group spotlight card rounded-3xl overflow-hidden mb-8">
        <div className="grid lg:grid-cols-2 items-center gap-10 p-7 sm:p-10">
            <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300 mb-5">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {t.badge}
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.title}</h3>
                <p className="text-zinc-400 leading-relaxed mb-7">{t.description}</p>

                <dl className="grid grid-cols-3 gap-3 mb-7">
                    {t.stats.map(([value, label]) => (
                        <div key={label} className="glass rounded-2xl px-4 py-3 text-center">
                            <dt className="sr-only">{label}</dt>
                            <dd className="text-2xl font-bold text-gradient">{value}</dd>
                            <dd className="text-xs text-zinc-400 mt-0.5">{label}</dd>
                        </div>
                    ))}
                </dl>

                <div className="flex flex-wrap gap-2 mb-8">
                    {featured.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300">{tag}</span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    <a href={featured.live} target="_blank" rel="noopener noreferrer"
                        className="group/btn btn-primary inline-flex items-center gap-2 text-white px-6 py-3 rounded-xl font-semibold">
                        {t.play}
                        <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </a>
                    <a href={featured.repo} target="_blank" rel="noopener noreferrer"
                        className="glass inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-zinc-200 hover:text-white hover:bg-white/10 transition-colors">
                        <GitHubIcon className="w-5 h-5" />
                        {t.code}
                    </a>
                </div>
            </div>

            <a href={featured.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true"
                className="block [perspective:1200px]">
                <div className="rounded-2xl border border-white/10 bg-[#0d0d18] shadow-2xl shadow-black/60 overflow-hidden transition-transform duration-700 ease-out [transform:rotateY(-8deg)_rotateX(4deg)] group-hover:[transform:none]">
                    <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 bg-white/5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-xs text-zinc-400">game-nigth.vercel.app</span>
                    </div>
                    <Image src={gameNightShot} alt={t.imageAlt} placeholder="blur"
                        sizes="(min-width: 1024px) 36rem, 100vw" className="w-full h-auto" />
                </div>
            </a>
        </div>
    </article>
)

const projectMeta = [
    { tags: ['React', 'Redux', 'Tailwind CSS'], gradient: 'from-indigo-500/30 via-violet-500/20 to-transparent' },
    { tags: ['Vue.js', 'Chart.js', 'SCSS'], gradient: 'from-fuchsia-500/30 via-pink-500/20 to-transparent' },
    { tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'], gradient: 'from-sky-500/30 via-indigo-500/20 to-transparent' },
]

const Projects = ({ t }) => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle index={2} title={t.title} intro={t.intro} />

            <FeaturedProject t={t.featured} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.items.map((item, i) => (
                    <article key={i} data-reveal style={{ '--delay': `${i * 120}ms` }}
                        className="group spotlight card rounded-3xl overflow-hidden transition-transform duration-500 hover:-translate-y-2">
                        <div className={`relative h-52 bg-gradient-to-br ${projectMeta[i].gradient} flex items-center justify-center overflow-hidden`}>
                            <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
                            <div className="relative grid place-items-center h-24 w-24 rounded-3xl glass transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fillRule="evenodd" clipRule="evenodd" d={projectIcons[i]} />
                                </svg>
                            </div>
                            <span className="absolute top-4 right-5 font-mono text-sm text-white/40">0{i + 1}</span>
                        </div>
                        <div className="p-7">
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-zinc-400 mb-5 leading-relaxed">{item.description}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {projectMeta[i].tags.map((tag) => (
                                    <span key={tag} className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300">{tag}</span>
                                ))}
                            </div>
                            <button type="button" className="inline-flex items-center gap-1.5 font-semibold text-violet-300 hover:text-white transition-colors">
                                {t.more}
                                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            <div className="text-center mt-14" data-reveal>
                <a href="https://github.com/mehriddinsaidov?tab=repositories" target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-zinc-200 hover:text-white hover:bg-white/10 hover:border-violet-400/40 transition-colors">
                    {t.all}
                    <ArrowRightIcon className="w-4 h-4" />
                </a>
            </div>
        </div>
    )
}

export default Projects

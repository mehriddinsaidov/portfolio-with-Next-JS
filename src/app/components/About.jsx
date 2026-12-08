import SectionTitle from './SectionTitle'
import { MapPinIcon } from './Icons'
import { stack } from './Header'

const skills = [
    { name: 'HTML & CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'UI/UX Design', level: 80 },
]

const About = ({ t, location, locationValue }) => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle index={1} title={t.title} />

            <div className="grid gap-6 md:grid-cols-3">
                {/* Journey */}
                <div data-reveal="left" className="spotlight card rounded-3xl p-8 md:p-10 md:col-span-2 overflow-hidden">
                    <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" aria-hidden="true" />
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-5">{t.journeyTitle}</h3>
                    <p className="text-zinc-400 leading-relaxed mb-5">{t.paragraph1}</p>
                    <p className="text-zinc-400 leading-relaxed">{t.paragraph2}</p>
                </div>

                {/* Skills */}
                <div data-reveal="right" style={{ '--delay': '150ms' }} className="spotlight card rounded-3xl p-8 md:row-span-2">
                    <h3 className="text-2xl font-bold text-white mb-8">{t.skillsTitle}</h3>
                    <div className="space-y-7">
                        {skills.map((s) => (
                            <div key={s.name}>
                                <div className="flex justify-between mb-2.5 text-sm">
                                    <span className="font-medium text-zinc-200">{s.name}</span>
                                    <span className="font-mono text-violet-300">{s.level}%</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                                    <div className="skill-bar h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 shadow-[0_0_16px_rgba(168,85,247,0.6)]"
                                        style={{ width: `${s.level}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Location */}
                <div data-reveal style={{ '--delay': '100ms' }} className="spotlight card rounded-3xl p-8 flex items-center gap-5">
                    <div className="grid place-items-center h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-violet-500/30">
                        <MapPinIcon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <p className="text-sm text-zinc-500">{location}</p>
                        <p className="text-lg font-semibold text-white">{locationValue}</p>
                    </div>
                </div>

                {/* Stack */}
                <div data-reveal style={{ '--delay': '200ms' }} className="spotlight card rounded-3xl p-8">
                    <p className="text-sm text-zinc-500 mb-4">{t.stackTitle}</p>
                    <div className="flex flex-wrap gap-2">
                        {stack.map((s) => (
                            <span key={s} className="rounded-lg bg-white/5 border border-white/10 px-3 py-1 text-sm text-zinc-300">{s}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About

import Image from 'next/image'
import avatar from '@/assets/avatar.png'
import { ArrowRightIcon, MapPinIcon } from './Icons'
import { ReactLogo, NextLogo, TailwindLogo, JavaScriptLogo, HtmlLogo, CssLogo } from './TechLogos'

export const stack = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS']

// Logos placed around the avatar; each floats with its own rhythm.
const orbitLogos = [
    { name: 'React', Logo: ReactLogo, pos: 'top-4 -left-5 sm:top-6 sm:-left-7', delay: '-1s', logoClass: 'spin-slow' },
    { name: 'JavaScript', Logo: JavaScriptLogo, pos: '-top-3 right-8 sm:-top-4 sm:right-12', delay: '-3s' },
    { name: 'Next.js', Logo: NextLogo, pos: 'top-[42%] -right-6 sm:-right-8', delay: '-5s' },
    { name: 'CSS3', Logo: CssLogo, pos: 'bottom-4 -right-3 sm:bottom-8 sm:-right-4', delay: '-2s' },
    { name: 'Tailwind CSS', Logo: TailwindLogo, pos: '-bottom-4 left-10 sm:-bottom-5 sm:left-14', delay: '-4s' },
    { name: 'HTML5', Logo: HtmlLogo, pos: 'top-[52%] -left-7 sm:-left-10', delay: '0s' },
]

const Header = ({ t, location }) => {
    return (
        <>
            {/* Background: grid + three drifting aurora blobs */}
            <div className="absolute inset-0 bg-grid" aria-hidden="true" />
            <div className="aurora w-[30rem] h-[30rem] bg-indigo-600 -top-32 -left-32" aria-hidden="true" />
            <div className="aurora w-[26rem] h-[26rem] bg-fuchsia-600 top-1/3 -right-32 [animation-delay:-6s]" aria-hidden="true" />
            <div className="aurora w-[22rem] h-[22rem] bg-violet-700 -bottom-20 left-1/3 [animation-delay:-12s]" aria-hidden="true" />

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex flex-col-reverse md:flex-row items-center gap-14">
                    <div className="md:w-1/2 text-center md:text-left">
                        <div className="hero-in inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-zinc-300 mb-7">
                            <MapPinIcon className="w-4 h-4 text-violet-400" />
                            {location}
                        </div>

                        <h1 style={{ '--delay': '100ms' }}
                            className="hero-in text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                            {t.greetingBefore}
                            <span className="text-gradient">{t.role}</span>
                            {t.greetingAfter}
                        </h1>

                        <p style={{ '--delay': '200ms' }} className="hero-in text-lg sm:text-xl text-zinc-400 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                            {t.subtitle}
                        </p>

                        <div style={{ '--delay': '300ms' }} className="hero-in flex flex-wrap justify-center md:justify-start gap-2.5 mb-10">
                            {stack.map((s) => (
                                <span key={s} className="glass rounded-full px-3.5 py-1 text-sm font-medium text-zinc-300 hover:text-white hover:border-violet-400/50 transition-colors">
                                    {s}
                                </span>
                            ))}
                        </div>

                        <div style={{ '--delay': '400ms' }} className="hero-in flex flex-wrap justify-center md:justify-start gap-4">
                            <a href="#projects" className="group btn-primary inline-flex items-center gap-2 text-white px-7 py-3.5 rounded-xl font-semibold">
                                {t.projectsButton}
                                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                            <a href="#contact" className="glass inline-flex items-center px-7 py-3.5 rounded-xl font-semibold text-zinc-200 hover:text-white hover:bg-white/10 transition-colors">
                                {t.contactButton}
                            </a>
                        </div>
                    </div>

                    <div className="hero-in-scale md:w-1/2 flex justify-center" style={{ '--delay': '200ms' }}>
                        <div className="float relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[26rem] lg:h-[26rem]">
                            <div className="avatar-glow" aria-hidden="true" />
                            <div className="avatar-ring" aria-hidden="true" />
                            <div className="absolute inset-0 rounded-full overflow-hidden border-[6px] border-[#07070d] bg-[#07070d]">
                                <Image src={avatar} alt={t.avatarAlt} priority sizes="(min-width: 1024px) 26rem, 20rem"
                                    className="w-full h-full object-cover object-[center_20%]" />
                            </div>
                            {/* Floating tech logos */}
                            {orbitLogos.map(({ name, Logo, pos, delay, logoClass }) => (
                                <span key={name} title={name} aria-hidden="true"
                                    style={{ animationDelay: delay }}
                                    className={`float logo-chip absolute ${pos} grid place-items-center h-11 w-11 sm:h-14 sm:w-14 rounded-2xl`}>
                                    <Logo className={`h-6 w-6 sm:h-8 sm:w-8 ${logoClass || ''}`} />
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a href="#about" aria-hidden="true" tabIndex={-1}
                className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 h-10 w-6 justify-center rounded-full border-2 border-white/25 pt-2">
                <span className="scroll-dot block h-2 w-1 rounded-full bg-white/70" />
            </a>
        </>
    )
}

export default Header

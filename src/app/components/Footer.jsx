import Image from 'next/image'
import logo from '../../assets/logo.svg'
import { socials } from './Icons'

const sections = ['home', 'about', 'projects', 'contact']

export const Footer = ({ t, nav }) => {
    return (
        <footer className="relative border-t border-white/10 bg-deep pt-14 pb-10 overflow-hidden">
            <div className="absolute left-1/2 -top-32 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-3xl" aria-hidden="true" />
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <a href="#home" aria-label="Mehriddin Saidov">
                        <Image src={logo} alt="Mehriddin Saidov" width={90} height={90} className="opacity-90 hover:opacity-100 transition-opacity light:invert" />
                    </a>

                    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                        {sections.map((s) => (
                            <a key={s} href={`#${s}`} className="text-zinc-400 hover:text-white transition-colors">{nav[s]}</a>
                        ))}
                    </nav>

                    <div className="flex gap-3">
                        {socials.map(({ href, label, Icon }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                                className="grid place-items-center h-10 w-10 rounded-xl bg-white/5 border border-white/10 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:text-white hover:border-violet-400/50">
                                <Icon className="w-[18px] h-[18px]" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-10 pt-8 border-t border-white/10 text-center text-sm text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} Mehriddin Saidov. {t.rights}</p>
                </div>
            </div>
        </footer>
    )
}

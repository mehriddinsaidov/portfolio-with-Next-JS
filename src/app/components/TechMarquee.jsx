const items = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Responsive Design', 'UI/UX']

// Endless scrolling strip of technologies. The list is rendered twice so the loop is seamless.
const TechMarquee = () => (
    <div className="relative border-y border-white/5 bg-white/[0.02] py-6 overflow-hidden marquee-mask" aria-hidden="true">
        <div className="marquee">
            {[...items, ...items].map((item, i) => (
                <span key={i} className="flex items-center gap-8 px-4 text-xl sm:text-2xl font-semibold text-zinc-500 hover:text-white transition-colors whitespace-nowrap">
                    {item}
                    <span className="text-violet-500/60">✦</span>
                </span>
            ))}
        </div>
    </div>
)

export default TechMarquee

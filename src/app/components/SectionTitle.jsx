const SectionTitle = ({ index, title, intro }) => (
    <div className="text-center mb-16" data-reveal>
        <span className="inline-block font-mono text-sm tracking-widest text-violet-400 mb-3">
            {String(index).padStart(2, '0')} —
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{title}</h2>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
        {intro && <p className="mt-6 text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">{intro}</p>}
    </div>
)

export default SectionTitle

'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// One small client component drives every animation on the page:
//  - scroll reveal: adds .is-visible to [data-reveal] elements when they enter the viewport
//  - spotlight: sets --mx/--my on .spotlight cards so a glow follows the cursor
export default function Effects() {
    // Re-run after a client-side language switch so reveal targets stay wired up
    const pathname = usePathname()

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible')
                        io.unobserve(entry.target)
                    }
                })
            },
            // Fire as soon as the element's top edge is 40px inside the screen. A percentage
            // threshold made tall cards on phones wait until a large part was already visible.
            { threshold: 0, rootMargin: '0px 0px -40px 0px' }
        )
        document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

        const onMove = (e) => {
            const card = e.target instanceof Element ? e.target.closest('.spotlight') : null
            if (!card) return
            const r = card.getBoundingClientRect()
            card.style.setProperty('--mx', `${e.clientX - r.left}px`)
            card.style.setProperty('--my', `${e.clientY - r.top}px`)
        }
        document.addEventListener('pointermove', onMove, { passive: true })

        return () => {
            io.disconnect()
            document.removeEventListener('pointermove', onMove)
        }
    }, [pathname])

    return null
}

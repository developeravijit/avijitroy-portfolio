import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'

/**
 * Fades and lifts every `.reveal` element inside `scope` as it scrolls into view.
 * Elements that enter together are staggered. Skipped when the visitor prefers reduced motion.
 */
export default function useReveal(scope, selector = '.reveal') {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.selector(scope)(selector)
        if (!items.length) return

        gsap.set(items, { opacity: 0, y: 32 })

        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: 'power3.out',
              overwrite: true,
            }),
        })
      })

      return () => mm.revert()
    },
    { scope },
  )
}

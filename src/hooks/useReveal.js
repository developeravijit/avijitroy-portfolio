import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'

/**
 * Lifts, scales and fades every `.reveal` element inside `scope` as it scrolls into view.
 * Elements that enter together are staggered. Skipped when the visitor prefers reduced motion.
 */
export default function useReveal(scope, selector = '.reveal') {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.selector(scope)(selector)
        if (!items.length) return

        gsap.set(items, { opacity: 0, y: 56, scale: 0.96 })

        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              stagger: 0.12,
              ease: 'power4.out',
              overwrite: 'auto',
            }),
        })
      })

      return () => mm.revert()
    },
    { scope },
  )
}

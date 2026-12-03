import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { requestPath } from '../../data/portfolio'
import './RequestPath.css'

export default function RequestPath() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const styles = getComputedStyle(document.documentElement)
        const accent = styles.getPropertyValue('--accent').trim()
        const line = styles.getPropertyValue('--line').trim()
        const nodes = gsap.utils.toArray('.path__node', root.current)

        // A request travels left to right through each stage, then the loop restarts.
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1 })
        nodes.forEach((node, i) => {
          tl.to(node, { borderColor: accent, boxShadow: '0 0 0 3px rgba(61,219,176,0.18)', duration: 0.25 }, i * 0.55)
          tl.to(node, { borderColor: line, boxShadow: '0 0 0 0 rgba(61,219,176,0)', duration: 0.5 }, i * 0.55 + 0.45)
        })

        gsap.from('.path__node, .path__arrow', {
          opacity: 0,
          y: 12,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="path" aria-label="Request path">
      <div className="container path__inner">
        <p className="path__label">Request path I build</p>
        <ol className="path__flow">
          {requestPath.map((step, i) => (
            <li key={step} className="path__item">
              <span className={`path__node${step === 'Express routes' ? ' path__node--core' : ''}`}>{step}</span>
              {i < requestPath.length - 1 && (
                <span className="path__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

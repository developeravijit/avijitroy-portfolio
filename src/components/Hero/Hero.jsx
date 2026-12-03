import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { profile } from '../../data/portfolio'
import './Hero.css'

const Key = ({ children }) => <span className="tok-key">"{children}"</span>
const Str = ({ children }) => <span className="tok-str">"{children}"</span>
const Val = ({ children }) => <span className="tok-val">{children}</span>

// The JSON response shown in the code card, built from profile data.
const lines = [
  { indent: 0, content: '{' },
  {
    indent: 1,
    content: (
      <>
        <Key>name</Key>: <Str>{profile.name}</Str>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>role</Key>: <Str>{profile.role}</Str>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>runtime</Key>: [<Str>Node.js</Str>, <Str>Express</Str>],
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>databases</Key>: [<Str>MongoDB</Str>, <Str>MySQL</Str>, <Str>Redis</Str>],
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>focus</Key>: [
      </>
    ),
  },
  { indent: 2, content: <Str>REST API design</Str> },
  { indent: 2, content: <Str>auth and RBAC</Str> },
  { indent: 2, content: <Str>query performance</Str> },
  { indent: 1, content: '],' },
  {
    indent: 1,
    content: (
      <>
        <Key>years_experience</Key>: <Val>"{profile.yearsExperience}"</Val>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>open_to_work</Key>: <Val>{String(profile.openToWork)}</Val>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <Key>location</Key>: <Str>{profile.location}</Str>
      </>
    ),
  },
  { indent: 0, content: '}' },
]

const titleWords = `${profile.name} builds APIs that stay fast and stay up.`.split(' ')

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.6 })
          .from('.hero__word', { yPercent: 110, duration: 0.85, stagger: 0.06 }, '-=0.3')
          .from('.hero__lead', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
          .from('.hero__actions .btn', { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
          .from('.code-card', { y: 36, opacity: 0, duration: 0.9 }, 0.4)
          .from('.code-card__line', { opacity: 0, x: -10, duration: 0.3, stagger: 0.06 }, '-=0.3')

        // Slow ambient drift on the glow behind the code card.
        gsap.to('.hero__glow', {
          x: -30,
          y: 24,
          scale: 1.1,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Blinking terminal cursor.
        gsap.to('.code-card__caret', { opacity: 0, duration: 0.01, repeat: -1, repeatDelay: 0.55 })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="hero container">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__copy">
        <p className="hero__eyebrow eyebrow">{profile.role} · Node.js</p>
        <h1 className="hero__title">
          {titleWords.map((word, i) => (
            <span key={i} className="hero__mask">
              <span className="hero__word">{word}</span>{' '}
            </span>
          ))}
        </h1>
        <p className="hero__lead">{profile.lead}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            See my projects
          </a>
          <a className="btn btn--ghost" href="#contact">
            Get in touch
          </a>
        </div>
      </div>

      <div className="code-card">
        <div className="code-card__bar">
          <span>
            <span className="code-card__method">GET</span> /v1/developers/me
          </span>
          <span className="code-card__status">200 OK</span>
        </div>
        <pre className="code-card__body" aria-label="API response describing Avijit Roy">
          {lines.map((line, i) => (
            <span key={i} className="code-card__line" style={{ paddingLeft: `${line.indent * 2}ch` }}>
              {line.content}
              {i === lines.length - 1 && <span className="code-card__caret" aria-hidden="true" />}
            </span>
          ))}
        </pre>
      </div>
    </section>
  )
}

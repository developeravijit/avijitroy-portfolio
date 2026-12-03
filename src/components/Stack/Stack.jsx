import { useRef } from 'react'
import useReveal from '../../hooks/useReveal'
import { skillGroups } from '../../data/portfolio'
import './Stack.css'

export default function Stack() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section ref={root} id="stack" className="section container">
      <div className="section__head reveal">
        <p className="eyebrow">/stack</p>
        <h2 className="section__title">The tools I reach for, and what I do with them</h2>
      </div>

      <div className="stack__grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="card stack__card reveal">
            <p className="stack__endpoint">{group.endpoint}</p>
            <h3 className="stack__title">{group.title}</h3>
            <ul className="stack__list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

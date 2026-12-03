import { useRef } from 'react'
import useReveal from '../../hooks/useReveal'
import { education } from '../../data/portfolio'
import './Education.css'

export default function Education() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section ref={root} className="section container edu">
      <div className="section__head edu__head reveal">
        <p className="eyebrow">/education</p>
        <h2 className="section__title">Education and certificates</h2>
      </div>

      <div className="edu__grid">
        {education.map((item) => (
          <div key={item.title} className="edu__item reveal">
            <p className="edu__period">{item.period}</p>
            <p className="edu__title">{item.title}</p>
            <p className="edu__place">{item.place}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

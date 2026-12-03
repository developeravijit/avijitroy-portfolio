import { useRef } from 'react'
import useReveal from '../../hooks/useReveal'
import { experience } from '../../data/portfolio'
import './Experience.css'

export default function Experience() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section ref={root} id="experience" className="section container exp">
      <div className="section__head exp__head reveal">
        <p className="eyebrow">/experience</p>
        <h2 className="section__title">Where I have shipped</h2>
      </div>

      <div className="exp__list">
        {experience.map((job) => (
          <article key={job.title + job.company} className="exp__item reveal">
            <div className="exp__meta">
              <span>{job.company}</span>
              <span>{job.period}</span>
            </div>
            <h3 className="exp__title">{job.title}</h3>
            <ul className="exp__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

import { useRef } from 'react'
import useReveal from '../../hooks/useReveal'
import { contact } from '../../data/portfolio'
import './Contact.css'

export default function Contact() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section ref={root} id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__copy reveal">
          <p className="eyebrow">/contact</p>
          <h2 className="contact__title">Hiring a backend developer? Send a request.</h2>
          <p className="contact__lead">
            I am open to full-time roles in backend and API development. I reply within one working day.
          </p>
        </div>

        <dl className="contact__card reveal">
          <div className="contact__row">
            <dt>email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div className="contact__row">
            <dt>phone</dt>
            <dd>{contact.phone}</dd>
          </div>
          <div className="contact__row">
            <dt>github</dt>
            <dd>
              <a href={contact.github.href} target="_blank" rel="noreferrer">
                {contact.github.label}
              </a>
            </dd>
          </div>
          <div className="contact__row">
            <dt>linkedin</dt>
            <dd>
              <a href={contact.linkedin.href} target="_blank" rel="noreferrer">
                {contact.linkedin.label}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

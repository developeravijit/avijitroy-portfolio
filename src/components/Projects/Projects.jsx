import { useRef } from "react";
import useReveal from "../../hooks/useReveal";
import "./Projects.css";
import { backendWork, frontendWork } from "../../data/portfolio";


export default function Projects() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} id="projects" className="section container">
      <div className="section__head reveal">
        <p className="eyebrow">/projects</p>
        <h2 className="section__title">Backend Work</h2>
      </div>

      <div className="projects__grid">
        {backendWork.map((project) => (
          <article key={project.title} className="card project reveal">
            <div className="project__bar">
              <span>{project.route}</span>
              <span className="project__status">{project.status}</span>
            </div>
            <div className="project__body">
              <h3 className="project__title">{project.title}</h3>
              <p className="project__summary">{project.summary}</p>
              <p className="project__result">{project.result}</p>
              <ul className="project__tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project__links">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="section__head reveal">
        <p className="eyebrow">/projects</p>
        <h2 className="section__title">Frontend Work</h2>
      </div>

      <div className="projects__grid">
        {frontendWork.map((project) => (
          <article key={project.title} className="card project reveal">
            <div className="project__bar">
              <span>{project.route}</span>
              <span className="project__status">{project.status}</span>
            </div>
            <div className="project__body">
              <h3 className="project__title">{project.title}</h3>
              <p className="project__summary">{project.summary}</p>
              <p className="project__result">{project.result}</p>
              <ul className="project__tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project__links">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

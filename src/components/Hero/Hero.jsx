import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { profile, skills } from "../../data/portfolio";
import "./Hero.css";

const Key = ({ children }) => <span className="tok-Key">"{children}"</span>;
const Str = ({ children }) => <span className="tok-str">"{children}"</span>;
const Val = ({ children }) => <span className="tok-val">{children}</span>;

// The JSON response shown in the code card, built from profile data.
const lines = [
  { indent: 0, content: "{" },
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
        <Key>Contact Me</Key>: [
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Phone</Key>: <Val>{profile.contact}</Val>
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Email</Key>: <Val>{profile.email}</Val>
      </>
    ),
  },
  { indent: 1, content: <>]</> },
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
        <Key>skills</Key>:
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Frontend</Key>: <Val>{skills.frontend}</Val>,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Backend</Key>: <Val>{skills.backend}</Val>,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Database</Key>: <Val>{skills.database}</Val>,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Authentication & Security</Key>: <Val>{skills.authentication}</Val>
        ,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <Key>Tools</Key>: <Val>{skills.tools}</Val>,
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
  { indent: 2, content: <Str>Auth and RBAC</Str> },
  { indent: 2, content: <Str>Query performance</Str> },
  { indent: 1, content: "]," },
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

  { indent: 0, content: "}" },
];

const titleWords =
  `${profile.name} builds APIs that stay fast and stay up.`.split(/\s+/);

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.6 })
          .from(
            ".hero__word",
            { yPercent: 110, duration: 0.85, stagger: 0.06 },
            "-=0.3",
          )
          .from(".hero__lead", { y: 20, opacity: 0, duration: 0.7 }, "-=0.5")
          .from(
            ".hero__actions .btn",
            { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 },
            "-=0.4",
          )
          .from(".code-card", { y: 36, opacity: 0, duration: 0.9 }, 0.4)
          .from(
            ".code-card__line",
            { opacity: 0, x: -10, duration: 0.3, stagger: 0.06 },
            "-=0.3",
          );

        // Slow ambient drift on the glow behind the code card.
        gsap.to(".hero__glow", {
          x: -30,
          y: 24,
          scale: 1.1,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Blinking terminal cursor.
        gsap.to(".code-card__caret", {
          opacity: 0,
          duration: 0.01,
          repeat: -1,
          repeatDelay: 0.55,
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero container">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__copy">
        <p className="hero__eyebrow eyebrow">{profile.role} · Node.js</p>
        <h1 className="hero__title">
          {titleWords.map((word, i) => (
            <span Key={i} className="hero__mask">
              <span className="hero__word">{word}</span>{" "}
            </span>
          ))}
        </h1>
        <p className="hero__lead">{profile.lead}</p>
        <div className="hero__actions">
          <a href="#projects" class="btn-3d">
            Projects
          </a>
          <a href="#contact" class="btn-3d">
            Get in Touch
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
        <pre
          className="code-card__body"
          aria-label="API response describing Avijit Roy"
        >
          {lines.map((line, i) => (
            <span
              Key={i}
              className="code-card__line"
              style={{ paddingLeft: `${line.indent * 2}ch` }}
            >
              {line.content}
              {i === lines.length - 1 && (
                <span className="code-card__caret" aria-hidden="true" />
              )}
            </span>
          ))}
        </pre>
      </div>
    </section>
  );
}

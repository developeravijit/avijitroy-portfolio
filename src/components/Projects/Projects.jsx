import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { backendWork, frontendWork } from "../../data/portfolio";
import SectionHead, { Em } from "../ui/SectionHead";
import Card from "../ui/Card";
import { ArrowUpRight, Github } from "../ui/Icons";

const tabs = [
  { id: "backend", label: "Backend", method: "POST", items: backendWork },
  { id: "frontend", label: "Frontend", method: "GET", items: frontendWork },
];

const statusText = { 200: "OK", 201: "Created", 101: "Switching Protocols" };

/* One colour world per card so the grid feels curated rather than uniform. */
const themes = [
  { glow: "bg-accent/35", glow2: "bg-accent-2/25", text: "text-accent" },
  { glow: "bg-accent-2/35", glow2: "bg-violet-500/25", text: "text-accent-2" },
  { glow: "bg-amber/30", glow2: "bg-rose/25", text: "text-amber" },
];

const slug = (s) => "/" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Cover({ project, method, theme, tall }) {
  return (
    <div
      className={`relative isolate overflow-hidden border-b border-line bg-[#080b10] ${
        tall ? "min-h-64 md:min-h-full md:border-b-0 md:border-r" : "h-56"
      }`}
    >
      <div aria-hidden="true" className={`absolute -left-10 -top-16 -z-10 size-72 rounded-full blur-[90px] ${theme.glow}`} />
      <div aria-hidden="true" className={`absolute -bottom-24 -right-10 -z-10 size-72 rounded-full blur-[90px] ${theme.glow2}`} />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000,transparent)]"
      />

      <div className="flex h-full flex-col justify-between p-6">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="rounded-full border border-line-strong bg-black/30 px-3 py-1 text-soft backdrop-blur">
            <span className={theme.text}>{method}</span> {slug(project.route)}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-ink backdrop-blur">
            {project.status} {statusText[project.status]}
          </span>
        </div>
        <p
          data-cover-text
          className={`font-display font-extrabold uppercase leading-[0.9] tracking-tighter text-white/90 transition-transform duration-700 ease-out group-hover/card:translate-x-2 ${
            tall ? "text-5xl sm:text-7xl" : "text-4xl sm:text-5xl"
          }`}
        >
          {project.route}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ project, method, index, featured }) {
  const theme = themes[index % themes.length];

  return (
    <Card
      as="article"
      data-cursor="Explore"
      className={`proj-card flex flex-col ${featured ? "md:col-span-2 md:grid md:grid-cols-[1.05fr_1fr]" : ""}`}
    >
      <Cover project={project} method={method} theme={theme} tall={featured} />

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[1.7rem]">
          {project.title}
        </h3>
        <p className={`mt-3 text-[15px] leading-relaxed text-soft ${featured ? "line-clamp-5" : "line-clamp-4"}`}>
          {project.summary}
        </p>
        <p className="mt-4 line-clamp-3 border-l border-line-strong pl-4 text-sm leading-relaxed text-muted">
          {project.result}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-soft"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
            >
              {link.label === "Github" && <Github className="size-4" />}
              {link.label}
              <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-bg" />
            </a>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default function Projects() {
  const root = useRef(null);
  const tabsRef = useRef(null);
  const indicator = useRef(null);
  const [tab, setTab] = useState("backend");
  const active = tabs.find((t) => t.id === tab);

  // Slide the pill indicator under the active tab.
  useLayoutEffect(() => {
    const btn = tabsRef.current?.querySelector(`[data-tab="${tab}"]`);
    if (!btn || !indicator.current) return;
    gsap.to(indicator.current, {
      x: btn.offsetLeft,
      width: btn.offsetWidth,
      duration: 0.55,
      ease: "power4.out",
    });
  }, [tab]);

  // Cards: clip-path wipe + rise on scroll (re-run on tab change), cover text parallax scrubbed to scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray(".proj-card", root.current);
        gsap.set(cards, { opacity: 0, y: 80, clipPath: "inset(12% 6% 12% 6% round 28px)" });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              duration: 1.2,
              stagger: 0.14,
              ease: "power4.out",
              overwrite: "auto",
              clearProps: "clipPath",
            }),
        });

        gsap.utils.toArray("[data-cover-text]", root.current).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 12 },
            {
              yPercent: -12,
              ease: "none",
              scrollTrigger: { trigger: el.closest(".proj-card"), start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [tab], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="projects" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHead index="02" label="/projects">
          Selected <Em>work</Em>, built end to end
        </SectionHead>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Project type"
          className="relative flex w-fit shrink-0 gap-1 rounded-full border border-line bg-white/[0.03] p-1"
        >
          <span
            ref={indicator}
            aria-hidden="true"
            className="absolute left-0 top-1 h-[calc(100%-8px)] w-0 rounded-full bg-ink"
          />
          {tabs.map((t) => (
            <button
              key={t.id}
              data-tab={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative z-10 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                tab === t.id ? "text-bg" : "text-soft hover:text-ink"
              }`}
            >
              {t.label}
              <span className={`font-mono text-[11px] ${tab === t.id ? "text-bg/60" : "text-muted"}`}>
                {String(t.items.length).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" className="mt-14 grid gap-4 md:grid-cols-2">
        {active.items.map((project, i) => (
          <ProjectCard key={tab + project.title} project={project} method={active.method} index={i} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}

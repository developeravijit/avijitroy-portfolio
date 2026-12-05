import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { onIntro } from "../../lib/intro";
import { profile, skills, backendWork, frontendWork } from "../../data/portfolio";
import Card from "../ui/Card";
import { ArrowRight, ArrowUpRight, MapPin } from "../ui/Icons";
import Magnetic from "../ui/Magnetic";
import Roll from "../ui/Roll";

/* ── JSON tokens for the "API response" card ── */
const Key = ({ children }) => <span className="text-accent-2">"{children}"</span>;
const Str = ({ children }) => <span className="text-amber">"{children}"</span>;
const Val = ({ children }) => <span className="text-accent">{children}</span>;
const Dim = ({ children }) => <span className="text-muted">{children}</span>;

const lines = [
  { indent: 0, content: <Dim>{"{"}</Dim> },
  { indent: 1, content: <><Key>name</Key><Dim>: </Dim><Str>{profile.name}</Str><Dim>,</Dim></> },
  { indent: 1, content: <><Key>role</Key><Dim>: </Dim><Str>{profile.role}</Str><Dim>,</Dim></> },
  { indent: 1, content: <><Key>contact</Key><Dim>: {"{"}</Dim></> },
  { indent: 2, content: <><Key>phone</Key><Dim>: </Dim><Val>{profile.contact}</Val><Dim>,</Dim></> },
  { indent: 2, content: <><Key>email</Key><Dim>: </Dim><Str>{profile.email}</Str></> },
  { indent: 1, content: <Dim>{"},"}</Dim> },
  { indent: 1, content: <><Key>skills</Key><Dim>: {"{"}</Dim></> },
  { indent: 2, content: <><Key>frontend</Key><Dim>: </Dim><Str>{skills.frontend}</Str><Dim>,</Dim></> },
  { indent: 2, content: <><Key>backend</Key><Dim>: </Dim><Str>{skills.backend}</Str><Dim>,</Dim></> },
  { indent: 2, content: <><Key>database</Key><Dim>: </Dim><Str>{skills.database}</Str><Dim>,</Dim></> },
  { indent: 2, content: <><Key>auth</Key><Dim>: </Dim><Str>{skills.authentication}</Str><Dim>,</Dim></> },
  { indent: 2, content: <><Key>tools</Key><Dim>: </Dim><Str>{skills.tools}</Str></> },
  { indent: 1, content: <Dim>{"},"}</Dim> },
  { indent: 1, content: <><Key>focus</Key><Dim>: [</Dim></> },
  { indent: 2, content: <><Str>REST API design</Str><Dim>,</Dim></> },
  { indent: 2, content: <><Str>Auth and RBAC</Str><Dim>,</Dim></> },
  { indent: 2, content: <Str>Query performance</Str> },
  { indent: 1, content: <Dim>],</Dim> },
  { indent: 1, content: <><Key>years_experience</Key><Dim>: </Dim><Val>{profile.yearsExperience}</Val><Dim>,</Dim></> },
  { indent: 1, content: <><Key>open_to_work</Key><Dim>: </Dim><Val>{String(profile.openToWork)}</Val><Dim>,</Dim></> },
  { indent: 1, content: <><Key>location</Key><Dim>: </Dim><Str>{profile.location}</Str></> },
  { indent: 0, content: <Dim>{"}"}</Dim> },
];

/* Headline: [word, emphasised?] */
const titleWords = [
  ...`${profile.name} builds APIs that stay`.split(" ").map((w) => [w, false]),
  ["fast", true],
  ["and", false],
  ["stay", false],
  ["up.", true],
];

function useKolkataClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const root = useRef(null);
  const time = useKolkataClock();
  const projectCount = backendWork.length + frontendWork.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrance: waits for the loader curtain, then plays.
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        tl.from("[data-anim=badge]", { y: 16, opacity: 0, duration: 0.7 })
          .from("[data-anim=word]", { yPercent: 120, rotate: 4, duration: 1.1, stagger: 0.07, ease: "power4.out" }, "-=0.4")
          .from("[data-anim=lead]", { y: 24, opacity: 0, duration: 0.8 }, "-=0.7")
          .from("[data-anim=cta]", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.55")
          .from("[data-anim=tile]", { y: 70, opacity: 0, scale: 0.94, duration: 1.1, stagger: 0.1, ease: "power4.out" }, "-=0.6")
          .from("[data-anim=line]", { opacity: 0, x: -14, duration: 0.35, stagger: 0.05 }, "-=0.9");

        // Stat counters tick up.
        root.current.querySelectorAll("[data-counter]").forEach((el) => {
          const to = Number(el.dataset.counter);
          const pad = Number(el.dataset.pad || 0);
          const o = { v: 0 };
          el.firstChild.textContent = String(0).padStart(pad, "0");
          tl.to(
            o,
            {
              v: to,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => (el.firstChild.textContent = String(Math.round(o.v)).padStart(pad, "0")),
            },
            "-=1.1",
          );
        });

        const off = onIntro(() => tl.play());

        // Mouse parallax on the ambient glows.
        const blobs = gsap.utils.toArray("[data-depth]", root.current);
        const movers = blobs.map((b) => ({
          x: gsap.quickTo(b, "x", { duration: 1.4, ease: "power3.out" }),
          y: gsap.quickTo(b, "y", { duration: 1.4, ease: "power3.out" }),
          d: Number(b.dataset.depth),
        }));
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.d);
            m.y(ny * m.d);
          });
        };
        window.addEventListener("mousemove", onMove);

        // Headline block drifts up and fades as you scroll away.
        gsap.to("[data-hero-copy]", {
          yPercent: -14,
          opacity: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
        });

        return () => {
          off();
          window.removeEventListener("mousemove", onMove);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden pb-10 pt-36 sm:pt-44">
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
        <div data-depth="90" className="absolute -top-40 left-[8%]"><div className="size-[520px] animate-drift rounded-full bg-accent/20 blur-[130px]" /></div>
        <div data-depth="-60" className="absolute -top-24 right-[4%]"><div className="size-[460px] animate-drift rounded-full bg-accent-2/20 blur-[130px] [animation-delay:-6s]" /></div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div data-hero-copy className="flex flex-col items-start gap-8">
          <div
            data-anim="badge"
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2 pr-4 font-mono text-xs text-soft backdrop-blur"
          >
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-accent">
              {profile.openToWork ? "Open to work" : "Busy"}
            </span>
            {profile.role} · Node.js
          </div>

          <h1 className="max-w-5xl font-display text-[clamp(2.8rem,8.4vw,6.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink text-balance">
            {titleWords.map(([word, em], i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-top">
                <span
                  data-anim="word"
                  className={
                    em
                      ? "inline-block bg-gradient-to-r from-accent to-accent-2 bg-clip-text pr-[0.08em] font-serif font-normal italic tracking-tight text-transparent"
                      : "inline-block"
                  }
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p data-anim="lead" className="max-w-2xl text-lg leading-relaxed text-soft sm:text-xl">
            {profile.lead}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span data-anim="cta">
              <Magnetic>
                <a
                  href="#projects"
                  className="group/roll group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-[15px] font-semibold text-bg transition-transform active:scale-95"
                >
                  <Roll>View projects</Roll>
                  <span className="grid size-9 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
                    <ArrowRight className="size-4" />
                  </span>
                </a>
              </Magnetic>
            </span>
            <span data-anim="cta">
              <Magnetic>
                <a
                  href="#contact"
                  className="group/roll inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-white/[0.06]"
                >
                  <Roll>Get in touch</Roll>
                  <ArrowUpRight className="size-4 text-muted" />
                </a>
              </Magnetic>
            </span>
          </div>
        </div>

        {/* ── Bento ── */}
        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          <Card tilt data-anim="tile" className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5 font-mono text-xs">
              <div className="flex items-center gap-4">
                <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                  <i className="size-3 rounded-full bg-[#ff5f57]" />
                  <i className="size-3 rounded-full bg-[#febc2e]" />
                  <i className="size-3 rounded-full bg-[#28c840]" />
                </span>
                <span className="text-soft">
                  <span className="mr-2 rounded bg-accent-2/15 px-1.5 py-0.5 font-medium text-accent-2">GET</span>
                  /v1/developers/me
                </span>
              </div>
              <span className="flex items-center gap-2 text-accent">
                <span className="size-1.5 rounded-full bg-accent" />
                200 OK
              </span>
            </div>
            <pre
              aria-label={`API response describing ${profile.name}`}
              className="overflow-x-auto px-3 py-5 font-mono text-[12.5px] leading-[1.85] sm:text-[13.5px]"
            >
              {lines.map((line, i) => (
                <span key={i} data-anim="line" className="flex">
                  <span className="w-8 shrink-0 select-none pr-4 text-right text-white/20">{i + 1}</span>
                  <span style={{ paddingLeft: `${line.indent * 2}ch` }} className="whitespace-pre">
                    {line.content}
                    {i === lines.length - 1 && (
                      <span aria-hidden="true" className="ml-1 inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-caret bg-accent" />
                    )}
                  </span>
                </span>
              ))}
            </pre>
          </Card>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <Card tilt data-anim="tile" className="flex flex-col justify-between p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Experience</p>
              <p className="mt-8 font-display text-6xl font-bold leading-none tracking-tighter text-ink">
                <span data-counter={profile.yearsExperience}>{profile.yearsExperience}</span>
                <span className="text-accent">+</span>
              </p>
              <p className="mt-2 text-sm text-soft">year shipping REST services</p>
            </Card>

            <Card tilt data-anim="tile" className="flex flex-col justify-between p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Projects</p>
              <p className="mt-8 font-display text-6xl font-bold leading-none tracking-tighter text-ink">
                <span data-counter={projectCount} data-pad="2">{String(projectCount).padStart(2, "0")}</span>
              </p>
              <p className="mt-2 text-sm text-soft">built and deployed</p>
            </Card>

            <Card data-anim="tile" className="col-span-2 flex flex-col justify-between gap-6 p-6">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
                <span className="flex items-center gap-2">
                  <MapPin className="size-4" /> {profile.location}
                </span>
                <span>IST · UTC+5:30</span>
              </div>
              <p className="font-display text-5xl font-bold tabular-nums tracking-tight text-ink sm:text-6xl">
                {time}
              </p>
            </Card>

            <Card data-anim="tile" className="col-span-2 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Core stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {["Node.js", "Express", "MongoDB", "MySQL", "JWT", "Swagger", "Socket.IO"].map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-soft"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

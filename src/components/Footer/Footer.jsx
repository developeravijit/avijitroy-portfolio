import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { profile } from "../../data/portfolio";
import { ArrowUp } from "../ui/Icons";
import Roll from "../ui/Roll";
import Magnetic from "../ui/Magnetic";

export default function Footer() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Giant wordmark rises into place as the footer scrolls into view.
        gsap.fromTo(
          "[data-mark] > span",
          { yPercent: 70, opacity: 0.2 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const letters = profile.name.toUpperCase().split("");

  return (
    <footer ref={root} className="overflow-hidden border-t border-line">
      <div
        data-mark
        aria-hidden="true"
        className="flex select-none justify-center overflow-hidden px-2 pt-12 font-display text-[clamp(3.2rem,15.5vw,15rem)] font-extrabold uppercase leading-[0.82] tracking-tighter"
      >
        {letters.map((l, i) => (
          <span
            key={i}
            className="inline-block bg-gradient-to-b from-white/80 via-white/20 to-transparent bg-clip-text pb-[0.06em] text-transparent transition-all duration-500 hover:from-accent hover:via-accent-2/60"
          >
            {l === " " ? " " : l}
          </span>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:px-8">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span className="hidden md:block">React · Tailwind CSS · GSAP · Node.js · Express · MongoDB · MySQL</span>
        <Magnetic strength={0.3}>
          <a
            href="#top"
            className="group/roll group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-soft transition-colors hover:border-line-strong hover:text-ink"
          >
            <Roll>Back to top</Roll>
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </Magnetic>
      </div>
    </footer>
  );
}

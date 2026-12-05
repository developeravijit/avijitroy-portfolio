import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import SplitWords from "./SplitWords";

export default function SectionHead({ index, label, children, className = "" }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 88%", once: true } });
        tl.from("[data-eyebrow-line]", { scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "power3.inOut" })
          .from("[data-eyebrow-text]", { opacity: 0, x: -12, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`flex max-w-3xl flex-col gap-5 ${className}`}>
      <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        <span data-eyebrow-text className="text-muted">{index}</span>
        <span data-eyebrow-line className="h-px w-8 bg-line-strong" />
        <span data-eyebrow-text>{label}</span>
      </p>
      <SplitWords className="font-display text-[clamp(2.1rem,5vw,3.75rem)] font-bold leading-[1.02] tracking-tight text-ink text-balance">
        {children}
      </SplitWords>
    </div>
  );
}

/** Editorial serif-italic accent used inside headings. */
export const Em = ({ children }) => (
  <em className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text pr-[0.06em] font-serif font-normal italic text-transparent">
    {children}
  </em>
);

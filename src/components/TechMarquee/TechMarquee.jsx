import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { getLenis } from "../../lib/lenis";

const rows = [
  { items: ["Node.js", "Express", "MongoDB", "MySQL", "JWT", "Swagger"], outline: false },
  { items: ["REST APIs", "Auth & RBAC", "Clean schemas", "Fast queries", "Socket.IO"], outline: true },
];

const Star = () => <span className="mx-6 text-accent sm:mx-10">✦</span>;

function Track({ items, outline, hidden }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center whitespace-nowrap">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span
            className={`font-display text-[clamp(3rem,9vw,8rem)] font-extrabold uppercase leading-none tracking-tighter ${
              outline ? "text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.4)]" : "text-ink"
            }`}
          >
            {t}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );
}

/** Oversized marquee rows. Speed follows scroll velocity and reverses with scroll direction. */
export default function TechMarquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const els = gsap.utils.toArray("[data-row]", root.current);
        const pos = els.map(() => 0);
        let dir = 1;
        let visible = false;

        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
        io.observe(root.current);

        const tick = () => {
          if (!visible) return;
          const lenis = getLenis();
          const v = lenis ? lenis.velocity : 0;
          if (Math.abs(v) > 0.2) dir = v > 0 ? 1 : -1;
          const boost = 1 + Math.min(Math.abs(v), 40) * 0.35;
          els.forEach((el, i) => {
            const base = i % 2 === 0 ? -0.045 : 0.045;
            pos[i] += base * dir * boost;
            gsap.set(el, { xPercent: gsap.utils.wrap(-50, 0, pos[i] - 25) });
          });
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-line py-12 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:py-16"
    >
      <div className="flex flex-col gap-4 sm:gap-6">
        {rows.map((row, i) => (
          <div key={i} className="overflow-hidden">
            <div data-row className="flex w-max will-change-transform motion-reduce:!transform-none">
              <Track {...row} />
              <Track {...row} hidden />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

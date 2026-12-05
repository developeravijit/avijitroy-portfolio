import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { education } from "../../data/portfolio";
import SectionHead, { Em } from "../ui/SectionHead";

export default function Education() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The line draws itself as you scroll through the list.
        gsap.fromTo(
          "[data-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-list]", start: "top 75%", end: "bottom 60%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray("[data-item]", root.current).forEach((item) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 78%", once: true } });
          tl.from(item.querySelector("[data-dot]"), { scale: 0, duration: 0.6, ease: "back.out(3)" })
            .from(item.querySelectorAll("[data-t]"), { y: 36, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power4.out" }, "-=0.3");
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionHead index="03" label="/education">
        Education and <Em>certificates</Em>
      </SectionHead>

      <ol data-list className="relative mt-14 ml-2 space-y-12 pl-8 sm:pl-12">
        <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-line" />
        <span
          aria-hidden="true"
          data-line
          className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-accent to-accent-2 shadow-[0_0_12px_rgb(61_219_176/0.7)]"
        />
        {education.map((item) => (
          <li key={item.title} data-item className="relative">
            <span
              aria-hidden="true"
              data-dot
              className="absolute -left-[41px] top-2 size-3 rounded-full border-2 border-accent bg-bg shadow-[0_0_14px_rgb(61_219_176/0.8)] sm:-left-[57px]"
            />
            <p data-t className="font-mono text-xs uppercase tracking-widest text-accent">{item.period}</p>
            <p data-t className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{item.title}</p>
            <p data-t className="mt-1 text-soft">{item.place}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

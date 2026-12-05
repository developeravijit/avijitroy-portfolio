import { Children, isValidElement, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

/**
 * Heading whose words slide up out of a mask when scrolled into view.
 * Strings are split per word; elements (like <Em>) animate as a single unit.
 */
export default function SplitWords({ children, as: Tag = "h2", className = "", start = "top 86%", stagger = 0.07 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current.querySelectorAll("[data-w]"), {
          yPercent: 115,
          rotate: 3,
          duration: 1,
          stagger,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
      });
    },
    { scope: ref },
  );

  const mask = (node, key) => (
    <span key={key} className="inline-block overflow-hidden pb-[0.14em] align-top">
      <span data-w className="inline-block origin-left">
        {node}
      </span>
    </span>
  );

  const out = [];
  Children.forEach(children, (child, i) => {
    if (typeof child === "string") {
      child.split(/\s+/).filter(Boolean).forEach((w, j) => {
        out.push(mask(w, `${i}-${j}`), " ");
      });
    } else if (isValidElement(child)) {
      out.push(mask(child, `e${i}`), " ");
    }
  });

  return (
    <Tag ref={ref} className={className}>
      {out}
    </Tag>
  );
}

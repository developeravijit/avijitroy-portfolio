import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

/** Wrap any element: it drifts toward the cursor like a magnet. */
export default function Magnetic({ children, strength = 0.35, className = "" }) {
  const wrap = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = wrap.current;
        const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
        const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
        const move = (e) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * strength);
          y((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const reset = () => {
          x(0);
          y(0);
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", reset);
        return () => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", reset);
        };
      });
    },
    { scope: wrap },
  );

  return (
    <span ref={wrap} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  );
}

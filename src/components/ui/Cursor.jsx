import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

/**
 * Trailing cursor ring (fine pointers only). Grows over links/buttons and
 * shows a label over anything with data-cursor="Label".
 */
export default function Cursor() {
  const ring = useRef(null);
  const label = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ring.current;
      gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      let shown = false;

      const move = (e) => {
        if (!shown) {
          shown = true;
          gsap.to(el, { opacity: 1, duration: 0.3 });
        }
        x(e.clientX);
        y(e.clientY);
      };
      const over = (e) => {
        const t = e.target.closest?.("[data-cursor], a, button");
        if (!t) return grow(false);
        const text = t.dataset?.cursor;
        grow(true, text);
      };
      const grow = (on, text) => {
        label.current.textContent = on && text ? text : "";
        gsap.to(el, {
          width: on ? (text ? 88 : 56) : 28,
          height: on ? (text ? 88 : 56) : 28,
          backgroundColor: on ? "rgba(61,219,176,0.16)" : "rgba(61,219,176,0)",
          borderColor: on ? "rgba(61,219,176,0.9)" : "rgba(255,255,255,0.45)",
          duration: 0.35,
          ease: "power3.out",
        });
      };
      const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
      const enter = () => shown && gsap.to(el, { opacity: 1, duration: 0.2 });

      window.addEventListener("mousemove", move);
      document.addEventListener("mouseover", over);
      document.documentElement.addEventListener("mouseleave", leave);
      document.documentElement.addEventListener("mouseenter", enter);
      return () => {
        window.removeEventListener("mousemove", move);
        document.removeEventListener("mouseover", over);
        document.documentElement.removeEventListener("mouseleave", leave);
        document.documentElement.removeEventListener("mouseenter", enter);
      };
    });
  });

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden size-7 place-items-center rounded-full border border-white/45 [@media(pointer:fine)]:grid"
    >
      <span ref={label} className="font-mono text-[10px] uppercase tracking-widest text-accent" />
    </div>
  );
}

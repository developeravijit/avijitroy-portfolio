import { gsap } from "../../lib/gsap";

const canTilt = () =>
  window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Surface card with a cursor-following spotlight and optional 3D tilt.
 */
export default function Card({ as: Tag = "div", tilt = false, className = "", children, ...rest }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    el.style.setProperty("--mx", `${px}px`);
    el.style.setProperty("--my", `${py}px`);
    if (tilt && canTilt()) {
      gsap.to(el, {
        rotationY: (px / r.width - 0.5) * 7,
        rotationX: -(py / r.height - 0.5) * 7,
        transformPerspective: 1000,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };
  const onLeave = (e) => {
    if (tilt) gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "elastic.out(1, 0.6)", overwrite: "auto" });
  };

  return (
    <Tag
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group/card relative isolate overflow-hidden rounded-[28px] border border-line bg-surface/80 backdrop-blur-sm transition-colors duration-300 hover:border-line-strong ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 bg-[radial-gradient(460px_circle_at_var(--mx,50%)_var(--my,50%),rgb(61_219_176/0.13),transparent_65%)]"
      />
      {children}
    </Tag>
  );
}

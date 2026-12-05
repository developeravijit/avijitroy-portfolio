import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

export default function ScrollProgress() {
  const bar = useRef(null);
  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_12px_rgb(61_219_176/0.8)]" />
    </div>
  );
}

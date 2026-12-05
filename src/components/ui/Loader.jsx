import { useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { getLenis } from "../../lib/lenis";
import { finishIntro } from "../../lib/intro";

const logs = ["Booting server", "Connecting MongoDB", "Mounting routes", "Warming cache", "200 OK"];

/** Boot-sequence preloader: counter + log lines, then a curtain lifts to reveal the site. */
export default function Loader() {
  const root = useRef(null);
  const [gone, setGone] = useState(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useGSAP(
    () => {
      if (reduce) {
        finishIntro();
        setGone(true);
        return;
      }
      getLenis()?.stop();
      const count = root.current.querySelector("[data-count]");
      const bar = root.current.querySelector("[data-bar]");
      const log = root.current.querySelector("[data-log]");
      const state = { v: 0 };

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-logo]", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.7)" })
        .from("[data-meta]", { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.4")
        .to(
          state,
          {
            v: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              const n = Math.round(state.v);
              count.textContent = String(n).padStart(3, "0");
              bar.style.transform = `scaleX(${state.v / 100})`;
              log.textContent = logs[Math.min(logs.length - 1, Math.floor(state.v / (100 / logs.length)))];
            },
          },
          0.3,
        )
        .to("[data-content]", { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" }, ">0.15")
        .to(root.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, ">-0.1")
        .add(() => {
          finishIntro();
          getLenis()?.start();
        }, "<0.55")
        .add(() => setGone(true));
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 sm:p-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgb(61_219_176/0.12),transparent_70%)]" />
      <div data-meta className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span>Avijit Roy</span>
        <span>Portfolio · {new Date().getFullYear()}</span>
      </div>

      <div data-content className="flex flex-col items-center gap-8">
        <div data-logo className="relative grid size-28 place-items-center rounded-[32px] border border-line-strong bg-[#0a1220] shadow-[0_0_80px_rgb(61_219_176/0.3)]">
          <img src="/images/logo-mark.png" alt="" className="w-20" />
          <span className="absolute -inset-3 animate-ping-slow rounded-[40px] border border-accent/40" />
        </div>
        <p data-meta className="font-mono text-sm text-soft">
          <span className="text-accent">$</span> <span data-log>Booting server</span>
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-caret bg-accent" />
        </p>
      </div>

      <div data-meta className="flex items-end justify-between gap-6">
        <div className="h-px flex-1 overflow-hidden bg-line-strong">
          <div data-bar className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2" />
        </div>
        <span data-count className="font-display text-6xl font-bold leading-none tabular-nums tracking-tighter text-ink sm:text-8xl">
          000
        </span>
      </div>
    </div>
  );
}

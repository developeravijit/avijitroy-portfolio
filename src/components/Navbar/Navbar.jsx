import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { profile, navLinks } from "../../data/portfolio";

export default function Navbar() {
  const root = useRef(null);
  const pill = useRef(null);

  useGSAP(
    () => {
      // Tighten and darken the pill once the page scrolls.
      ScrollTrigger.create({
        start: "top -20",
        onToggle: (self) => {
          pill.current.dataset.scrolled = self.isActive ? "true" : "false";
        },
      });

      const mm = gsap.matchMedia(root.current);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(pill.current, {
          y: -40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.1,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <header ref={root} className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        ref={pill}
        data-scrolled="false"
        className="pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-line bg-bg/40 py-2 pl-2 pr-2 backdrop-blur-xl transition-all duration-300 data-[scrolled=true]:border-line-strong data-[scrolled=true]:bg-bg/80 data-[scrolled=true]:shadow-[0_12px_40px_-12px_rgb(0_0_0/0.8)]"
      >
        <a href="#top" aria-label={`${profile.name}, home`} className="flex items-center gap-3 rounded-full pr-3">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-[#0a1220] ring-1 ring-line-strong">
            <img src="/images/logo-mark.png" alt="" className="h-7 w-auto" />
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-ink sm:block">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-soft transition-colors hover:bg-white/[0.06] hover:text-ink sm:px-4 ${link.label === "Contact" ? "hidden sm:block" : ""}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-1 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.04] active:scale-95"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-500" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}

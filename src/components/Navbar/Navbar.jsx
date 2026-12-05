import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { onIntro } from "../../lib/intro";
import { profile, navLinks } from "../../data/portfolio";
import Magnetic from "../ui/Magnetic";
import Roll from "../ui/Roll";

export default function Navbar() {
  const root = useRef(null);
  const pill = useRef(null);
  const [active, setActive] = useState("");

  useGSAP(
    () => {
      // Tighten and darken the pill once the page scrolls.
      ScrollTrigger.create({
        start: "top -20",
        onToggle: (self) => {
          pill.current.dataset.scrolled = self.isActive ? "true" : "false";
        },
      });

      // Highlight the link for the section currently in view.
      navLinks.forEach((link) => {
        const el = document.querySelector(link.href);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(link.href),
          onLeaveBack: () => setActive((a) => (a === link.href ? "" : a)),
        });
      });

      const mm = gsap.matchMedia(root.current);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(pill.current, { y: -80, opacity: 0 });
        const off = onIntro(() =>
          gsap.to(pill.current, { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.35 }),
        );
        return off;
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
        <a href="#top" aria-label={`${profile.name}, home`} className="group/roll flex items-center gap-3 rounded-full pr-3">
          <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-[#0a1220] ring-1 ring-line-strong transition-transform duration-500 group-hover/roll:rotate-[360deg]">
            <img src="/images/logo-mark.png" alt="" className="h-7 w-auto" />
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-ink sm:block">
            <Roll>{profile.name}</Roll>
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={`group/roll relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 ${
                active === link.href ? "bg-white/[0.08] text-ink" : "text-soft hover:text-ink"
              } ${link.label === "Contact" ? "hidden sm:block" : ""}`}
            >
              <Roll>{link.label}</Roll>
            </a>
          ))}
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="group/roll ml-1 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition-transform active:scale-95"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-500" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <Roll>Hire me</Roll>
            </a>
          </Magnetic>
        </nav>
      </div>
    </header>
  );
}

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { profile, navLinks } from "../../data/portfolio";
import "./Navbar.css";

export default function Navbar() {
  const root = useRef(null);

  useGSAP(
    () => {
      // Add a blurred background and border once the page scrolls.
      ScrollTrigger.create({
        start: "top -10",
        onToggle: (self) =>
          root.current.classList.toggle("is-scrolled", self.isActive),
      });

      const mm = gsap.matchMedia(root.current);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });
        gsap.to(".nav__dot", {
          boxShadow: "0 0 0 10px rgba(61,219,176,0)",
          duration: 1.8,
          repeat: -1,
          ease: "power1.out",
          startAt: { boxShadow: "0 0 0 0 rgba(61,219,176,0.55)" },
        });
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#top">
          <span className="nav__dot" aria-hidden="true" />
          <div className="logo">
            <img src="images/logo.png" alt="" />
          </div>
        </a>
        <nav aria-label="Primary" className="nav__links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// Framer-style inertial smooth scrolling, wired into GSAP's ticker + ScrollTrigger.
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let instance = null;

export const getLenis = () => instance;

export function initLenis() {
  if (instance) return instance;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return null;

  instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  instance.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => instance.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return instance;
}

export function scrollToTarget(target, opts = {}) {
  if (instance) instance.scrollTo(target, { offset: -90, duration: 1.4, ...opts });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

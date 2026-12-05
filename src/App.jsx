import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import RequestPath from "./components/RequestPath/RequestPath.jsx";
import Stack from "./components/Stack/Stack.jsx";
import TechMarquee from "./components/TechMarquee/TechMarquee.jsx";
// import Experience from "./components/Experience/Experience.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Education from "./components/Education/Education.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Loader from "./components/ui/Loader.jsx";
import Cursor from "./components/ui/Cursor.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import { scrollToTarget } from "./lib/lenis";

// Fine film grain: adds the tactile, premium feel of Framer templates.
const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function App() {
  // Route in-page anchors through Lenis so every jump glides.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const target = id === "#top" ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      scrollToTarget(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <div
        aria-hidden="true"
        style={{ backgroundImage: grain }}
        className="pointer-events-none fixed inset-0 z-[70] opacity-[0.045] mix-blend-overlay"
      />
      <Navbar />
      <main>
        <Hero />
        <RequestPath />
        <Stack />
        <TechMarquee />
        {/* <Experience /> */}
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

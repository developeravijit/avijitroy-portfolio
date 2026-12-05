import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import RequestPath from "./components/RequestPath/RequestPath.jsx";
import Stack from "./components/Stack/Stack.jsx";
// import Experience from "./components/Experience/Experience.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Education from "./components/Education/Education.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RequestPath />
        <Stack />
        {/* <Experience /> */}
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

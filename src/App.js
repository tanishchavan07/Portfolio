import { useState } from "react";
import "./styles/global.css";
import About from "./components/About/About";
import BootLoader, { BOOT_LOADER_SESSION_KEY } from "./components/BootLoader/BootLoader";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import { ScrollMouse } from "./components/Objects3D/Objects3D";
import WebGLField from "./components/WebGLField/WebGLField";
import useSmoothScroll from "./hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();
  const [loaderComplete, setLoaderComplete] = useState(
    () => window.sessionStorage.getItem(BOOT_LOADER_SESSION_KEY) === "true"
  );

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <WebGLField />
      <ScrollMouse />
      <div className="system-grid" aria-hidden="true" />
      {!loaderComplete && <BootLoader onComplete={() => setLoaderComplete(true)} />}
      <Navbar />
      <main id="main-content">
        {loaderComplete && <Hero />}
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

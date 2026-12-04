import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "../../data/portfolio";
import Icon from "../Icon";
import "./Navbar.css";

const RESUME_URL = "/Tanish_Chavan_Resume.pdf";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const sections = ["hero", ...NAV_ITEMS.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const firstLink = mobileMenuRef.current?.querySelector("a");
    firstLink?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="control-nav">
        <div className="control-nav__progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
        <a className="control-nav__brand" href="#hero" aria-label="Tanish Chavan, home">
          TC<span>.</span>
        </a>
        <nav className="control-nav__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              className={activeSection === item.id ? "is-active" : ""}
              href={`#${item.id}`}
              key={item.id}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="control-nav__resume" href={RESUME_URL} download="Tanish_Chavan_Resume.pdf">
          Resume <Icon name="down" size={14} />
        </a>
        <button
          ref={menuButtonRef}
          className="control-nav__toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>
      <nav
        ref={mobileMenuRef}
        id="mobile-navigation"
        className={`mobile-navigation${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {NAV_ITEMS.map((item, index) => (
          <a
            href={`#${item.id}`}
            key={item.id}
            style={{ "--menu-index": index }}
            onClick={closeMenu}
          >
            <span>0{index + 1}</span>{item.label}<Icon name="arrow" size={17} />
          </a>
        ))}
        <a className="mobile-navigation__resume" href={RESUME_URL} download="Tanish_Chavan_Resume.pdf" onClick={closeMenu}>
          Download résumé <Icon name="down" size={16} />
        </a>
      </nav>
    </>
  );
}

import { useEffect, useState } from "react";
import "./styles/global.css";
import { PROFILE, EXPERIENCE, PROJECTS, SKILLS, EDUCATION } from "./data/portfolio";
import useReveal from "./hooks/useReveal";
import WebGLField from "./components/WebGLField/WebGLField";

const NAV = ["About", "Experience", "Skills", "Projects", "Contact"];

function GitHubIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>;
}

const TYPING_WORDS = ["MERN stack apps", "REST APIs", "React interfaces", "mobile experiences", "scalable backends"];

function Typing() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPING_WORDS[index];
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        if (text !== word) setText(word.slice(0, text.length + 1));
        else setDeleting(true);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (!next) {
          setDeleting(false);
          setIndex((value) => (value + 1) % TYPING_WORDS.length);
        }
      }
    }, !deleting && text === word ? 1200 : deleting ? 38 : 58);
    return () => window.clearTimeout(timeout);
  }, [deleting, index, text]);

  return <span className="typing"><span>{text}</span><span className="typing-cursor" aria-hidden="true" /></span>;
}

function WireframeSphere() {
  return (
    <div className="sphere-stage" aria-hidden="true">
      <div className="sphere-glow" />
      <div className="wire-sphere">
        {Array.from({ length: 9 }, (_, i) => <span key={`lat-${i}`} className="latitude" style={{ transform: `rotateX(${12 + i * 18}deg) translateZ(0)` }} />)}
        {Array.from({ length: 8 }, (_, i) => <span key={`lon-${i}`} className="longitude" style={{ transform: `rotateY(${i * 22.5}deg)` }} />)}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setLoaded(true));
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useReveal();

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <div className={`loader${loaded ? " out" : ""}`} role="status" aria-label="Loading portfolio">
        <div className="loader-cube" aria-hidden="true">
          <div className="face f">TC</div><div className="face b" /><div className="face l" />
          <div className="face r" /><div className="face t" /><div className="face bo" />
        </div>
        <div className="loader-txt">INITIALISING</div>
      </div>

      <WebGLField />
      <div className="grid-bg" aria-hidden="true" />

      <nav className={scrolled ? "navbar scrolled" : "navbar"} aria-label="Primary navigation">
        <button className="brand" type="button" onClick={() => go("hero")} aria-label="Go to home">TC<span>.</span></button>
        <ul className="nav-links">
          {NAV.map((item) => <li key={item}><button type="button" onClick={() => go(item.toLowerCase())}>{item}</button></li>)}
        </ul>
        <div className="nav-actions">
          <a className="nav-resume" href="/Tanish_Chavan_Resume.pdf" download="Tanish_Chavan_Resume.pdf">Résumé <span>↗</span></a>
          <button type="button" className="menu-button" aria-label="Toggle navigation menu" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <button type="button" className="mobile-close" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>×</button>
        {NAV.map((item) => <button type="button" key={item} onClick={() => go(item.toLowerCase())}>{item}</button>)}
      </div>

      <main id="main-content">
        <section id="hero" className="hero section-shell">
          <div className="hero-copy">
            <div className="availability"><span /> Available for opportunities</div>
            <p className="hero-kicker">FULL-STACK DEVELOPER</p>
            <h1>Tanish<br /><span>Chavan</span></h1>
            <div className="hero-role">I build <Typing /></div>
            <p className="hero-summary">Computer Science undergraduate specializing in full-stack development, creating secure, responsive applications with modern interfaces and scalable backend systems.</p>
            <div className="hero-actions">
              <button type="button" className="button button-primary" onClick={() => go("projects")}>Explore my work <span>↘</span></button>
              <button type="button" className="button button-secondary" onClick={() => go("contact")}>Let’s talk</button>
            </div>
          </div>
          <div className="hero-visual"><WireframeSphere /><div className="coordinate coordinate-a">19.033° N</div><div className="coordinate coordinate-b">73.029° E</div></div>
          <a className="hero-scroll" href="#about" aria-label="Scroll to about section"><span>SCROLL</span><i /></a>
        </section>

        <section id="about" className="section section-shell">
          <div className="section-heading rev"><p>01 / ABOUT</p><h2>Building, Learning &amp;<br /><span>Creating with Technology.</span></h2></div>
          <div className="about-grid">
            <div className="about-intro rev">
              <p>I’m a Computer Science undergraduate based in {PROFILE.location}, interested in full-stack development, backend systems, databases, AI-powered applications, and solving real-world problems.</p>
              <p>I enjoy turning practical ideas into complete applications—from responsive product interfaces and REST APIs to database-driven workflows.</p>
              <a className="text-link" href="/Tanish_Chavan_Resume.pdf" download="Tanish_Chavan_Resume.pdf">Download résumé <span>↓</span></a>
            </div>
            <div className="about-highlights rev">
              {[['01','Full Stack Development','Modern web applications'],['02','Backend & API Development','Secure, scalable services'],['03','Database-driven Applications','Structured data workflows'],['04','AI-powered Projects','Intelligent product features']].map(([number,title,detail]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}
            </div>
          </div>
          <div className="education-heading rev"><p>EDUCATION</p><span /></div>
          <div className="education-row rev">
            {EDUCATION.map((item, index) => (
              <article className="education-card" key={item.degree}>
                <div className="education-index">0{index + 1}</div>
                <div className="education-symbol">{item.icon}</div>
                <div className="education-content"><p>{item.year}</p><h3>{item.degree}</h3><h4>{item.place}</h4><div className="education-badges"><strong>{item.score}</strong>{item.badge && <span>{item.badge}</span>}</div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section section-shell">
          <div className="section-heading rev"><p>02 / EXPERIENCE</p><h2>Professional <span>journey.</span></h2></div>
          <div className="experience-list">
            {EXPERIENCE.map((job, index) => (
              <article className="experience-card rev" key={job.company}>
                <div className="experience-index"><span>{job.icon}</span><strong>0{index + 1}</strong></div>
                <div className="experience-main"><p>{job.period}</p><h3>{job.company}</h3><h4>{job.role}</h4><ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
                <div className="experience-tech"><span className="experience-tech-label">STACK</span>{job.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section section-shell">
          <div className="section-heading rev"><p>03 / TOOLKIT</p><h2>Technology <span>stack.</span></h2></div>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([category, skill]) => (
              <article className="skill-card rev" key={category}><div className="skill-card-head"><span>{skill.icon}</span><h3>{category}</h3></div><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>
            ))}
          </div>
        </section>

        <section id="projects" className="section section-shell">
          <div className="section-heading projects-heading rev"><div><p>04 / SELECTED WORK</p><h2>Built with purpose.<br /><span>Designed to scale.</span></h2></div><p className="heading-note">A selection of full-stack, mobile, and systems projects.</p></div>
          <div className="project-grid">
            {PROJECTS.map((project, index) => (
              <article className="project-card rev" key={project.title}>
                {project.live && <a className="project-card-link" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live website in a new tab`} />}
                <div className={`project-preview${project.previewType === "link" ? " project-preview-fallback" : ""}`}>
                  {project.previewType === "iframe" ? (
                    <iframe className="project-preview-frame" src={project.live} title={`${project.title} live website preview`} loading="lazy" scrolling="no" tabIndex="-1" aria-hidden="true" />
                  ) : (
                    <a className="project-preview-fallback-link" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live project in a new tab`}>
                      <strong>{project.title}</strong><span>View Live Project ↗</span>
                    </a>
                  )}
                  <span className="project-number">0{index + 1}</span>
                </div>
                <div className="project-body"><div className="project-title-row"><div><p>{project.subtitle}</p><h3>{project.title}</h3></div><span className="project-status">{project.live ? "LIVE" : "SOURCE"}</span></div>
                  <ul className="project-features">{project.features.slice(0, 4).map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className="project-tech">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    {project.live ? <a className="project-live" href={project.live} target="_blank" rel="noreferrer">Live Demo <span>↗</span></a> : <span className="project-private">Private / unavailable</span>}
                    {project.github ? <a className="project-code" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code on GitHub`}><GitHubIcon /> Code</a> : <span className="project-code unavailable"><GitHubIcon /> Code unavailable</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section section-shell">
          <div className="contact-panel rev">
            <div className="contact-copy"><p>05 / CONTACT</p><h2>Have a project in mind?<br /><span>Let’s build it.</span></h2><div className="contact-location">Navi Mumbai, Maharashtra · India</div></div>
            <div className="contact-links"><a href={`mailto:${PROFILE.email}`}><span>Email</span><strong>{PROFILE.email}</strong><i>↗</i></a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>in/tanish-chavan</strong><i>↗</i></a><a href={PROFILE.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>tanishchavan07</strong><i>↗</i></a></div>
          </div>
        </section>
      </main>

      <footer><div className="footer-shell"><button type="button" className="brand footer-brand" onClick={() => go("hero")}>TC<span>.</span></button><p>© {new Date().getFullYear()} Tanish Santosh Chavan</p><button type="button" className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button></div></footer>

      {showTop && <button type="button" className="scroll-top show" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll back to top">↑</button>}
    </div>
  );
}

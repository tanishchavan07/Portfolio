import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTENT, PROJECTS } from "../../data/portfolio";
import Icon from "../Icon";
import SectionHeading from "../SectionHeading";
import "./Projects.css";

function ProjectPreview({ project }) {
  const previewRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);

  useLayoutEffect(() => {
    const preview = previewRef.current;
    if (!preview) return undefined;

    const updateScale = (width = preview.getBoundingClientRect().width) => setPreviewScale(width / 1280);
    updateScale();

    const ResizeObserverConstructor = window.ResizeObserver;
    if (!ResizeObserverConstructor) {
      window.addEventListener("resize", updateScale);
      return () => window.removeEventListener("resize", updateScale);
    }

    const observer = new ResizeObserverConstructor((entries) => updateScale(entries[0].contentRect.width));
    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (project.previewType !== "iframe" || loaded || failed) return undefined;
    const timeout = window.setTimeout(() => setFailed(true), 7000);
    return () => window.clearTimeout(timeout);
  }, [failed, loaded, project.previewType]);

  return (
    <div
      className={`project-card__preview${failed || project.previewType !== "iframe" ? " is-fallback" : ""}`}
      ref={previewRef}
    >
      {project.previewType === "iframe" && !failed && project.live && (
        <iframe
          className={loaded ? "project-card__frame is-loaded" : "project-card__frame"}
          width="1280"
          height="800"
          src={project.live}
          title={`${project.title} live website preview`}
          loading="lazy"
          scrolling="no"
          style={{ transform: `scale(${previewScale})` }}
          tabIndex="-1"
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      )}
      <div className="project-card__preview-fallback" aria-hidden={loaded && !failed}>
        <span className="project-card__preview-grid" />
        <div className="project-card__preview-window">
          <div className="project-card__preview-bar"><i /><i /><i /></div>
          <div className="project-card__preview-title">{project.title}</div>
          <p>{project.subtitle}</p>
        </div>
        {(project.previewType !== "iframe" || failed) && <span className="project-card__preview-note">{CONTENT.projects.previewUnavailable}</span>}
      </div>
    </div>
  );
}

function ProjectDetailsDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const titleId = `project-details-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const appRoot = document.getElementById("root");
    const previousInert = appRoot?.inert;
    const previousOverflow = document.body.style.overflow;
    if (appRoot) appRoot.inert = true;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (appRoot) appRoot.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="project-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
        <header className="project-dialog__header">
          <div>
            <p>{project.subtitle}</p>
            <h2 id={titleId}>{project.title}</h2>
          </div>
          <button type="button" ref={closeButtonRef} onClick={onClose} aria-label={CONTENT.projects.closeDetails}>
            <Icon name="close" size={19} />
          </button>
        </header>
        <h3>Project features</h3>
        <ul className="project-dialog__features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <h3>Technology</h3>
        <ul className="project-dialog__tech">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </section>
    </div>,
    document.body
  );
}

function ProjectCard({ project }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const closeDetails = useCallback(() => setDetailsOpen(false), []);

  return (
    <article className="project-card">
      <ProjectPreview project={project} />
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.subtitle}</p>
        <div className="project-card__tags" aria-label="Technologies used">
          {project.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-card__actions">
          {project.live && (
            <a className="project-button project-button--primary" href={project.live} target="_blank" rel="noopener noreferrer">
              {CONTENT.projects.liveButton}<Icon name="arrow" size={15} />
            </a>
          )}
          {project.github && (
            <a className="project-button project-button--secondary" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code on GitHub`}>
              <Icon name="github" size={15} />{CONTENT.projects.codeButton}
            </a>
          )}
          <button className="project-button project-button--details" type="button" onClick={() => setDetailsOpen(true)}>
            {CONTENT.projects.detailsButton}<Icon name="arrow" size={15} />
          </button>
        </div>
      </div>
      {detailsOpen && <ProjectDetailsDialog project={project} onClose={closeDetails} />}
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section-shell content-section projects-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        label={CONTENT.projects.eyebrow}
        title={CONTENT.projects.titleLead}
        accent={CONTENT.projects.titleAccent}
        subtitle={CONTENT.projects.subtitle}
      />
      <div className="projects-grid">
        {PROJECTS.map((project) => <ProjectCard project={project} key={project.title} />)}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import "./ProjectShowcase.css";

function Preview({ project }) {
  const box = useRef(null);
  const [scale, setScale] = useState(0.4);
  const useImage = Boolean(project.image);
  const useFrame = !useImage && project.live && project.previewType !== "link";

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1280));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ps-screen" ref={box}>
      {useImage && <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />}
      {useFrame && (
        <iframe src={project.live} title={`${project.title} preview`} loading="lazy" scrolling="no"
          tabIndex="-1" aria-hidden="true" style={{ transform: `scale(${scale})` }} />
      )}
      {!useImage && !useFrame && (
        <div className="ps-fallback"><strong>{project.title}</strong><span>{project.subtitle}</span></div>
      )}
    </div>
  );
}

export default function ProjectShowcase({ projects }) {
  const root = useRef(null);

  useEffect(() => {
    const rows = root.current.querySelectorAll(".ps-row");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("ps-in"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.2 });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [projects]);

  return (
    <div className="ps-list" ref={root}>
      {projects.map((project, index) => (
        <article className="ps-row" key={project.title}>
          <div className="ps-stage">
            <div className="ps-window">
              <div className="ps-layer ps-layer-2" aria-hidden="true" />
              <div className="ps-layer ps-layer-1" aria-hidden="true" />
              <div className="ps-front">
                <div className="ps-bar" aria-hidden="true"><i /><i /><i /><span>{project.title.toLowerCase().replace(/\s+/g, "-")}</span></div>
                <Preview project={project} />
              </div>
            </div>
          </div>
          <div className="ps-info">
            <p className="ps-count">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
            <h3>{project.title}</h3>
            <p className="ps-sub">{project.subtitle}</p>
            <ul>{(project.features || []).slice(0, 4).map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <div className="ps-tech">{(project.tech || []).map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="ps-actions">
              {project.live && <a className="ps-primary" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>}
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Code ↗</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

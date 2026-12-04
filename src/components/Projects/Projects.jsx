import { CONTENT, PROJECTS } from "../../data/portfolio";
import ProjectShowcase from "../Objects3D/ProjectShowcase";
import SectionHeading from "../SectionHeading";
import "./Projects.css";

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
      <div className="projects-showcase model-wrapper">
        <ProjectShowcase projects={PROJECTS} />
      </div>
    </section>
  );
}

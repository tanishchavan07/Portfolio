import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CONTENT, EXPERIENCE } from "../../data/portfolio";
import Icon from "../Icon";
import SectionHeading from "../SectionHeading";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Experience() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(".experience__line-fill", { scaleY: 1 });
      return;
    }

    gsap.fromTo(".experience__line-fill", { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 65%",
        scrub: true,
      },
    });
  }, { scope: sectionRef });

  return (
    <section className="section-shell content-section experience-section" id="experience" ref={sectionRef} aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        label={CONTENT.experience.eyebrow}
        title={CONTENT.experience.titleLead}
        accent={CONTENT.experience.titleAccent}
        subtitle={CONTENT.experience.subtitle}
      />
      <div className="experience-timeline">
        <div className="experience__line" aria-hidden="true"><span className="experience__line-fill" /></div>
        {EXPERIENCE.map((job, index) => (
          <article className="experience-commit" key={job.company}>
            <div className="experience-commit__node" aria-hidden="true"><span /></div>
            <div className="experience-commit__meta">
              <span className="experience-commit__sequence">COMMIT 0{index + 1}</span>
              <span className="experience-commit__period">{job.period}</span>
            </div>
            <div className="experience-commit__content">
              <div className="experience-commit__heading">
                <div>
                  <p>{job.role}</p>
                  <h3>{job.company}</h3>
                </div>
                <Icon name="code" size={18} />
              </div>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="experience-commit__stack" aria-label="Technology stack">
                <span>STACK</span>
                {job.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

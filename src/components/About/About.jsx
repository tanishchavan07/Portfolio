import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { CONTENT, EDUCATION, PROFILE } from "../../data/portfolio";
import Icon from "../Icon";
import SectionHeading from "../SectionHeading";
import "./About.css";

function GradeCard() {
  const cardRef = useRef(null);
  const visible = useInView(cardRef, { once: true, amount: 0.55 });
  const grade = EDUCATION.find((item) => item.degree.startsWith("BSc"))?.score.match(/\d+(\.\d+)?/)?.[0] || "0";
  const target = Number(grade);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1100;
    const animateCount = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(target * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(animateCount);
    };
    frame = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(frame);
  }, [target, visible]);

  return (
    <article className="about-card about-card--grade" ref={cardRef} aria-label={`CGPA: ${grade} out of 10`}>
      <div className="about-card__topline"><span>ACADEMIC SIGNAL</span><Icon name="code" size={16} /></div>
      <div className="about-card__grade">{count.toFixed(2)}<span>/10</span></div>
      <p>{EDUCATION.find((item) => item.degree.startsWith("BSc"))?.score.replace(/^CGPA:\s*/, "CGPA ")}</p>
      <div className="about-card__meter" aria-hidden="true"><i style={{ transform: `scaleX(${count / 10})` }} /></div>
    </article>
  );
}

export default function About() {
  return (
    <section className="section-shell content-section about-section" id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        label={CONTENT.about.eyebrow}
        title={CONTENT.about.titleLead}
        accent={CONTENT.about.titleAccent}
        subtitle={CONTENT.about.subtitle}
      />
      <div className="about-grid">
        <article className="about-card about-card--intro">
          <div className="about-card__topline"><span>PROFILE // OVERVIEW</span><span className="status-dot" /></div>
          <p>{CONTENT.about.intro}</p>
          <p>{CONTENT.about.detail}</p>
          <span className="about-card__index">01</span>
        </article>
        <GradeCard />
        <article className="about-card about-card--location">
          <div className="about-card__topline"><span>LOCATION // NODE</span><Icon name="pin" size={16} /></div>
          <h3>{PROFILE.location.split(",")[0]}</h3>
          <p>{PROFILE.location.split(",").slice(1).join(",").trim()}</p>
          <span className="about-card__coordinates">{PROFILE.coordinates}</span>
        </article>
        <article className="about-card about-card--focus">
          <div className="about-card__topline"><span>CURRENT FOCUS</span><Icon name="terminal" size={16} /></div>
          <h3>{CONTENT.about.focus}</h3>
          <p>{CONTENT.about.focusDetail}</p>
          <span className="about-card__focus-mark">01 / 04</span>
        </article>
        <article className="about-card about-card--education">
          <div className="about-card__topline"><span>EDUCATION // LOG</span><Icon name="book" size={16} /></div>
          <div className="about-education-list">
            {EDUCATION.map((item, index) => (
              <div className="about-education" key={item.degree}>
                <span className="about-education__index">0{index + 1}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.place}</p>
                </div>
                <span className="about-education__year">{item.year}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

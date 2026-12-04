import { CONTENT, PROFILE } from "../../data/portfolio";
import Icon from "../Icon";
import { AboutPhone } from "../Objects3D/Objects3D";
import SectionHeading from "../SectionHeading";
import "./About.css";

const RESUME_URL = "/Tanish_Chavan_Resume.pdf";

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
          <a className="button button--primary about-card__resume" href={RESUME_URL} download="Tanish_Chavan_Resume.pdf">
            {CONTENT.contact.resumeButton}<Icon name="down" size={16} />
          </a>
          <span className="about-card__index">01</span>
        </article>
        <div className="about-phone model-wrapper"><AboutPhone /></div>
        <article className="about-card about-card--location">
          <div className="about-card__topline"><span>LOCATION // NODE</span><Icon name="pin" size={16} /></div>
          <h3>{PROFILE.location.split(",")[0]}</h3>
          <p>{PROFILE.location.split(",").slice(1).join(",").trim()}</p>
          <span className="about-card__coordinates">{PROFILE.coordinates}</span>
        </article>
      </div>
    </section>
  );
}

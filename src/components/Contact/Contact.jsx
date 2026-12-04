import { useEffect, useRef, useState } from "react";
import { CONTENT, PROFILE } from "../../data/portfolio";
import Icon from "../Icon";
import { Keyboard3D } from "../Objects3D/Objects3D";
import SectionHeading from "../SectionHeading";
import "./Contact.css";

const RESUME_URL = "/Tanish_Chavan_Resume.pdf";
const linkedinHandle = new URL(PROFILE.linkedin).pathname.replace(/^\/+/, "");
const githubHandle = new URL(PROFILE.github).pathname.replace(/^\/+/, "");

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const copyTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  const copyEmail = async () => {
    window.clearTimeout(copyTimerRef.current);
    setCopyError("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(CONTENT.contact.copyFailed);
    }
  };

  return (
    <section className="section-shell content-section contact-section" id="contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        label={CONTENT.contact.eyebrow}
        title={CONTENT.contact.titleLead}
        accent={CONTENT.contact.titleAccent}
        subtitle={CONTENT.contact.subtitle}
      />
      <div className="contact-layout">
        <div className="contact-model model-wrapper"><Keyboard3D /></div>
        <div className="contact-copy">
          <a className="contact-button contact-button--primary" href={RESUME_URL} download="Tanish_Chavan_Resume.pdf">
            <Icon name="down" size={16} /> {CONTENT.contact.resumeButton}
          </a>
          <div className="contact-cards">
            <article className="contact-card">
              <div className="contact-card__identity">
                <span className="contact-card__icon"><Icon name="mail" size={18} /></span>
                <div><p>{CONTENT.contact.emailLabel}</p><span>{PROFILE.email}</span></div>
              </div>
              <div className="contact-card__actions">
                <a className="contact-button contact-button--primary" href={`mailto:${PROFILE.email}`}>
                  {CONTENT.contact.sendEmail}<Icon name="arrow" size={15} />
                </a>
                <button className="contact-button contact-button--secondary" type="button" onClick={copyEmail}>
                  <Icon name={copied ? "check" : "copy"} size={15} />{copied ? CONTENT.contact.copied : CONTENT.contact.copyEmail}
                </button>
              </div>
              <span className="contact-card__status" role="status">{copied ? CONTENT.contact.copied : copyError}</span>
            </article>
            <article className="contact-card">
              <div className="contact-card__identity">
                <span className="contact-card__icon"><Icon name="linkedin" size={18} /></span>
                <div><p>{CONTENT.contact.linkedinLabel}</p><span>{linkedinHandle}</span></div>
              </div>
              <a className="contact-button contact-button--secondary contact-card__single-action" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                {CONTENT.contact.linkedinAction}<Icon name="arrow" size={15} />
              </a>
            </article>
            <article className="contact-card">
              <div className="contact-card__identity">
                <span className="contact-card__icon"><Icon name="github" size={18} /></span>
                <div><p>{CONTENT.contact.githubLabel}</p><span>{githubHandle}</span></div>
              </div>
              <a className="contact-button contact-button--secondary contact-card__single-action" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                {CONTENT.contact.githubAction}<Icon name="arrow" size={15} />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

import "./SectionHeading.css";

export default function SectionHeading({ label, title, accent, subtitle, id }) {
  return (
    <header className="section-heading">
      <p className="section-heading__label">{label}</p>
      <h2 id={id}>{title} <span>{accent}</span></h2>
      <p className="section-heading__subtitle">{subtitle}</p>
      <span className="section-heading__rule" aria-hidden="true" />
    </header>
  );
}

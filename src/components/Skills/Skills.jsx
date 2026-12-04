import { useState } from "react";
import { CONTENT, SKILL_ICONS, SKILLS } from "../../data/portfolio";
import { siCss, siDart, siExpress, siFlutter, siGit, siGithub, siHtml5, siJavascript, siMongodb, siMysql, siNextdotjs, siNodedotjs, siOpenapiinitiative, siPostgresql, siPostman, siPython, siReact, siRender, siSupabase, siTailwindcss, siVercel, siVscodium } from "simple-icons";
import { DatabaseModel, ServerRack } from "../Objects3D/Objects3D";
import SectionHeading from "../SectionHeading";
import "./Skills.css";

const skillLogos = {
  javascript: siJavascript,
  python: siPython,
  dart: siDart,
  react: siReact,
  nextjs: siNextdotjs,
  flutter: siFlutter,
  html5: siHtml5,
  css3: siCss,
  tailwindcss: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  openapi: siOpenapiinitiative,
  mongodb: siMongodb,
  mysql: siMysql,
  postgresql: siPostgresql,
  supabase: siSupabase,
  git: siGit,
  github: siGithub,
  postman: siPostman,
  vscodium: siVscodium,
  vercel: siVercel,
  render: siRender,
};

const skillRings = [
  { id: "inner", label: "Languages", legend: "Inner ring · Languages", categories: ["Languages"], revealDelay: 0 },
  { id: "middle", label: "Backend + Databases", legend: "Middle ring · Backend + Databases", categories: ["Backend", "Databases"], revealDelay: 140 },
  { id: "outer", label: "Frontend + Tools", legend: "Outer ring · Frontend + Tools", categories: ["Frontend", "Tools"], revealDelay: 280 },
].map((ring) => ({
  ...ring,
  skills: ring.categories.flatMap((category) => SKILLS[category].items.map((name) => ({ name, category }))),
}));

function SkillLogo({ skill }) {
  const icon = skillLogos[SKILL_ICONS[skill]];
  return (
    <span className="skills-orbit__icon" aria-hidden="true">
      {SKILL_ICONS[skill] === "openjdk" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" focusable="false">
          <path d="M8 2.5c2 1.4-1.6 2.1.2 3.6M12 2c2 1.5-1.6 2.2.2 3.8M16 2.5c2 1.4-1.6 2.1.2 3.6" />
          <path d="M5 9h12v5.2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M4 21h15" />
        </svg>
      ) : icon ? (
        <svg viewBox="0 0 24 24" focusable="false"><path d={icon.path} /></svg>
      ) : null}
    </span>
  );
}

function SkillRing({ ring, activeCategory, onCategoryChange }) {
  return (
    <div
      className={`skills-orbit__ring skills-orbit__ring--${ring.id}`}
      aria-label={`${ring.legend} skills`}
    >
      <div className="skills-orbit__rotation">
        <ul className="skills-orbit__items">
          {ring.skills.map((skill, index) => {
            const angle = (index / ring.skills.length) * 360;
            return (
              <li
                className="skills-orbit__item"
                key={`${skill.category}-${skill.name}`}
                style={{
                  "--angle": `${angle}deg`,
                  "--counter-angle": `${-angle}deg`,
                  "--item-delay": `${ring.revealDelay + index * 45}ms`,
                }}
                onPointerEnter={() => onCategoryChange(skill.category)}
                onPointerLeave={() => onCategoryChange(null)}
              >
                <span className="skills-orbit__angle-counter">
                  <span className="skills-orbit__spin-counter">
                    <span className="skills-orbit__pop">
                      <span className="skills-orbit__badge"><SkillLogo skill={skill.name} /></span>
                      <span className="skills-orbit__name">{skill.name}</span>
                    </span>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <span className="skills-orbit__mobile-label">
        {ring.categories.includes(activeCategory) ? activeCategory : ring.label}
      </span>
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);
  const orbitClassName = `skills-orbit${activeCategory ? " skills-orbit--active" : ""}`;

  return (
    <section className="section-shell content-section skills-section" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        label={CONTENT.skills.eyebrow}
        title={CONTENT.skills.titleLead}
        accent={CONTENT.skills.titleAccent}
        subtitle={CONTENT.skills.subtitle}
      />
      <div className="skills-showcase">
        <div className="skills-showcase__model skills-showcase__model--database model-wrapper">
          <DatabaseModel />
        </div>
        <div className={orbitClassName}>
          <div className="skills-orbit__stage">
            <span className="skills-orbit__radar" aria-hidden="true" />
            {skillRings.map((ring) => (
              <SkillRing key={ring.id} ring={ring} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
            ))}
            <div className="skills-orbit__core" aria-live="polite">
              <span>{activeCategory || "MY STACK"}</span>
            </div>
          </div>
          <div className="skills-orbit__legend" aria-label="Orbit ring categories">
            {skillRings.map((ring) => <span key={ring.id}>{ring.legend}</span>)}
          </div>
        </div>
        <div className="skills-showcase__model skills-showcase__model--server model-wrapper">
          <ServerRack />
        </div>
      </div>
    </section>
  );
}

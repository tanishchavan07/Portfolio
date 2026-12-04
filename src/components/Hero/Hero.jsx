import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/dist/SplitText";
import { useGSAP } from "@gsap/react";
import { CONTENT, PROFILE } from "../../data/portfolio";
import Icon from "../Icon";
import Laptop3D from "../Laptop3D/Laptop3D";
import "./Hero.css";

gsap.registerPlugin(SplitText, useGSAP);

const RESUME_URL = "/Tanish_Chavan_Resume.pdf";

function ScrambleLabel({ text }) {
  const labelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const label = labelRef.current;
    if (!label) return undefined;
    if (reduceMotion) {
      label.textContent = text;
      return undefined;
    }
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const start = performance.now();
    const duration = 620;
    let frame = 0;
    const decode = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const resolved = Math.floor(progress * text.length);
      label.textContent = text.split("").map((character, index) => {
        if (character === " " || index < resolved) return character;
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }).join("");
      if (progress < 1) frame = requestAnimationFrame(decode);
      else label.textContent = text;
    };
    frame = requestAnimationFrame(decode);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, text]);

  return <span className="hero__kicker-decode" ref={labelRef} aria-label={text}>{text}</span>;
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [firstName, ...remainingName] = PROFILE.name.split(" ");
  const lastName = remainingName[remainingName.length - 1];

  useGSAP(() => {
    if (!titleRef.current) return undefined;
    const words = [...titleRef.current.querySelectorAll(".hero__name-word")];
    const splits = words.map((word) => new SplitText(word, { type: "chars", charsClass: "hero__char" }));
    const chars = splits.flatMap((split) => split.chars);
    if (reduceMotion) {
      gsap.set(chars, { clearProps: "all" });
    } else {
      gsap.fromTo(chars, { yPercent: 115, autoAlpha: 0 }, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.045,
        delay: 0.12,
        ease: "power3.out",
      });
    }
    return () => splits.forEach((split) => split.revert());
  }, { scope: sectionRef, dependencies: [reduceMotion], revertOnUpdate: true });

  return (
    <section className="hero section-shell" id="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__availability"><span className="status-dot" /> {CONTENT.hero.availability}</p>
        <p className="hero__kicker"><ScrambleLabel text={CONTENT.hero.kicker} /></p>
        <motion.h1
          id="hero-title"
          ref={titleRef}
          aria-label={PROFILE.name}
          initial={false}
        >
          <span className="hero__name-word">{firstName}</span>
          <span className="hero__name-word hero__name-outline">{lastName}</span>
        </motion.h1>
        <p className="hero__role"><span className="hero__role-mark">/</span><span className="hero__role-text">{PROFILE.role}</span></p>
        <p className="hero__summary">{CONTENT.hero.summary}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projects">{CONTENT.hero.projectAction}<Icon name="arrow" size={16} /></a>
          <a className="button button--secondary" href={RESUME_URL} download="Tanish_Chavan_Resume.pdf">{CONTENT.hero.resumeAction}<Icon name="down" size={15} /></a>
        </div>
        <p className="hero__coordinates"><Icon name="pin" size={14} /> {PROFILE.coordinates}</p>
      </div>
      <div className="hero__visual">
        <Laptop3D />
      </div>
      <a className="hero__scroll" href="#about"><span>SCROLL TO EXPLORE</span><Icon name="down" size={15} /></a>
    </section>
  );
}

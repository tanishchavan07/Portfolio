import { useEffect, useRef, useState } from "react";
import "./BootLoader.css";

export const BOOT_LOADER_SESSION_KEY = "portfolio-ignition-loader-seen";

const MESSAGE_WORDS = "SET YOUR HEART ABLAZE".split(" ");
const randomBetween = (minimum, maximum) => minimum + Math.random() * (maximum - minimum);
const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

function createFireParticle(width, height, intensity) {
  return {
    x: Math.random() * width,
    y: height + randomBetween(0, 90),
    velocityX: randomBetween(-24, 24),
    velocityY: -randomBetween(115, 245 + intensity * 115),
    width: randomBetween(7, 22),
    length: randomBetween(35, 100 + intensity * 90),
    life: randomBetween(0.7, 1.55),
    age: 0,
    phase: randomBetween(0, Math.PI * 2),
    alpha: randomBetween(0.12, 0.3),
  };
}

function createSpark(width, height) {
  return {
    x: Math.random() * width,
    y: height + randomBetween(0, 24),
    velocityX: randomBetween(-22, 22),
    velocityY: -randomBetween(45, 115),
    size: randomBetween(0.7, 2.1),
    life: randomBetween(0.8, 1.8),
    age: 0,
    alpha: randomBetween(0.28, 0.75),
  };
}

function createSmoke(width, height) {
  return {
    x: Math.random() * width,
    y: height + randomBetween(0, 35),
    velocityX: randomBetween(-13, 13),
    velocityY: -randomBetween(22, 54),
    radius: randomBetween(28, 90),
    life: randomBetween(1.1, 2.1),
    age: 0,
    alpha: randomBetween(0.018, 0.045),
  };
}

export default function BootLoader({ onComplete }) {
  const canvasRef = useRef(null);
  const skipRef = useRef(() => {});
  const onCompleteRef = useRef(onComplete);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [progress, setProgress] = useState(0);
  const [burning, setBurning] = useState(false);
  const [reducedExiting, setReducedExiting] = useState(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    window.sessionStorage.setItem(BOOT_LOADER_SESSION_KEY, "true");

    if (reducedMotion) {
      const fadeTimeout = window.setTimeout(() => setReducedExiting(true), 430);
      const completionTimeout = window.setTimeout(() => onCompleteRef.current(), 650);
      return () => {
        window.clearTimeout(fadeTimeout);
        window.clearTimeout(completionTimeout);
      };
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const fire = [];
    const sparks = [];
    const smoke = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let animationFrame = 0;
    let completionTimeout = 0;
    let isRunning = true;
    let burnStarted = false;
    let lastTimestamp = null;
    let lastProgress = -1;
    const startTime = performance.now();

    const resize = () => {
      if (!canvas || !context) return;
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const drawFire = (particle, intensity, elapsed) => {
      const lifeRatio = particle.age / particle.life;
      const lifeProgress = Number.isFinite(lifeRatio) ? clamp(lifeRatio, 0, 1) : 1;
      const fade = (1 - lifeProgress) ** 1.4;
      const length = particle.length * (1 - lifeProgress * 0.35);
      const flameWidth = particle.width * (1 - lifeProgress * 0.65);
      const sway = Math.sin(elapsed * 4 + particle.phase) * flameWidth * 0.8;
      const top = particle.y - length;
      const base = particle.y + length * 0.12;
      const safeIntensity = Number.isFinite(intensity) ? clamp(intensity, 0, 1) : 0;
      const rawAlpha = particle.alpha * fade * safeIntensity;
      const alpha = Number.isFinite(rawAlpha) ? clamp(rawAlpha, 0, 1) : 0;
      const gradient = context.createLinearGradient(0, top, 0, base);
      gradient.addColorStop(0, "rgba(245,245,245,0)");
      gradient.addColorStop(0.3, `rgba(220,220,220,${alpha * 0.48})`);
      gradient.addColorStop(0.72, `rgba(128,128,128,${alpha * 0.72})`);
      gradient.addColorStop(1, `rgba(54,54,54,${alpha * 0.3})`);

      context.fillStyle = gradient;
      context.beginPath();
      context.moveTo(particle.x, base);
      context.bezierCurveTo(
        particle.x - flameWidth * 1.5,
        particle.y + length * 0.45,
        particle.x - flameWidth * 0.65 + sway,
        particle.y + length * 0.12,
        particle.x + sway,
        top
      );
      context.bezierCurveTo(
        particle.x + flameWidth * 0.65 + sway,
        particle.y + length * 0.12,
        particle.x + flameWidth * 1.5,
        particle.y + length * 0.45,
        particle.x,
        base
      );
      context.fill();
    };

    const render = (elapsed, delta) => {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const growth = clamp((elapsed - 0.3) / 1.25, 0, 1);
      const surge = elapsed > 1.95 ? clamp((elapsed - 1.95) / 0.4, 0, 1) * 0.55 : 0;
      const intensity = Math.min(1, growth * 0.8 + surge);

      if (elapsed > 0.08 && sparks.length < 150 && Math.random() < 0.72) sparks.push(createSpark(width, height));
      if (intensity > 0.05 && fire.length < 360) {
        const count = 2 + Math.floor(intensity * (surge > 0.15 ? 11 : 6));
        for (let index = 0; index < count; index += 1) fire.push(createFireParticle(width, height, intensity));
      }
      if (intensity > 0.3 && smoke.length < 36 && Math.random() < 0.35) smoke.push(createSmoke(width, height));

      fire.forEach((particle) => {
        particle.age += delta;
        particle.x += (particle.velocityX + Math.sin(elapsed * 3 + particle.phase) * 12) * delta;
        particle.y += particle.velocityY * delta;
      });
      sparks.forEach((spark) => {
        spark.age += delta;
        spark.x += spark.velocityX * delta;
        spark.y += spark.velocityY * delta;
      });
      smoke.forEach((puff) => {
        puff.age += delta;
        puff.x += puff.velocityX * delta;
        puff.y += puff.velocityY * delta;
      });

      if (intensity > 0) {
        const glow = context.createRadialGradient(width * 0.5, height, 0, width * 0.5, height, height * 0.68);
        glow.addColorStop(0, `rgba(210,210,210,${0.045 * intensity})`);
        glow.addColorStop(1, "rgba(80,80,80,0)");
        context.fillStyle = glow;
        context.fillRect(0, height * 0.32, width, height * 0.68);
      }

      fire.forEach((particle) => drawFire(particle, intensity, elapsed));

      context.save();
      context.filter = "blur(13px)";
      smoke.forEach((puff) => {
        const fade = (1 - puff.age / puff.life) * intensity;
        const gradient = context.createRadialGradient(puff.x, puff.y, 0, puff.x, puff.y, puff.radius);
        gradient.addColorStop(0, `rgba(160,160,160,${puff.alpha * fade})`);
        gradient.addColorStop(1, "rgba(80,80,80,0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.ellipse(puff.x, puff.y, puff.radius, puff.radius * 0.58, 0, 0, Math.PI * 2);
        context.fill();
      });
      context.restore();

      sparks.forEach((spark) => {
        const fade = (1 - spark.age / spark.life) * spark.alpha;
        context.fillStyle = `rgba(235,235,235,${fade})`;
        context.shadowBlur = 7;
        context.shadowColor = `rgba(220,220,220,${fade})`;
        context.beginPath();
        context.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        context.fill();
      });
      context.shadowBlur = 0;

      for (let index = fire.length - 1; index >= 0; index -= 1) {
        if (fire[index].age >= fire[index].life) fire.splice(index, 1);
      }
      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        if (sparks[index].age >= sparks[index].life) sparks.splice(index, 1);
      }
      for (let index = smoke.length - 1; index >= 0; index -= 1) {
        if (smoke[index].age >= smoke[index].life) smoke.splice(index, 1);
      }
    };

    const beginBurn = () => {
      if (burnStarted) return;
      burnStarted = true;
      isRunning = false;
      window.cancelAnimationFrame(animationFrame);
      setProgress(100);
      setBurning(true);
      completionTimeout = window.setTimeout(() => onCompleteRef.current(), 460);
    };
    skipRef.current = beginBurn;

    const tick = (timestamp) => {
      if (!isRunning) return;
    const frameTime = Number.isFinite(timestamp) ? timestamp : performance.now();
    if (lastTimestamp !== null && frameTime - lastTimestamp < 1000 / 30) {
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }
    const elapsed = Math.max(0, (frameTime - startTime) / 1000);
    const delta = lastTimestamp === null ? 0 : clamp((frameTime - lastTimestamp) / 1000, 0, 0.05);
    lastTimestamp = frameTime;

      render(elapsed, delta);
      const nextProgress = Math.min(100, Math.round((elapsed / 2.55) * 100));
      if (nextProgress !== lastProgress) {
        lastProgress = nextProgress;
        setProgress(nextProgress);
      }
      if (elapsed >= 2.55) {
        beginBurn();
        return;
      }
      animationFrame = window.requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    animationFrame = window.requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(completionTimeout);
      window.removeEventListener("resize", resize);
      skipRef.current = () => {};
    };
  }, [reducedMotion]);

  const letters = (word, wordIndex) => [...word].map((letter, letterIndex) => (
    <span
      className="ignition-loader__letter"
      key={`${wordIndex}-${letterIndex}`}
      style={{ "--letter-delay": `${0.62 + (wordIndex * 7 + letterIndex) * 0.055}s` }}
      aria-hidden="true"
    >
      {letter}
    </span>
  ));

  return (
    <div
      className={`ignition-loader${burning ? " ignition-loader--burning" : ""}${reducedMotion ? " ignition-loader--reduced" : ""}${reducedExiting ? " ignition-loader--reduced-exiting" : ""}`}
      role="status"
      aria-label="Set your heart ablaze"
    >
      {!reducedMotion && <canvas className="ignition-loader__canvas" ref={canvasRef} aria-hidden="true" />}
      <div className="ignition-loader__content">
        <h1 className="ignition-loader__message" aria-label="SET YOUR HEART ABLAZE">
          {MESSAGE_WORDS.map((word, wordIndex) => (
            <span className="ignition-loader__word" key={word}>{letters(word, wordIndex)}</span>
          ))}
        </h1>
        {!reducedMotion && (
          <div className="ignition-loader__progress" aria-hidden="true">
            <div className="ignition-loader__track"><span style={{ width: `${progress}%` }} /></div>
            <span className="ignition-loader__percentage">{progress}%</span>
          </div>
        )}
      </div>
      {!reducedMotion && (
        <button className="ignition-loader__skip" type="button" onClick={() => skipRef.current()}>
          Skip
        </button>
      )}
    </div>
  );
}

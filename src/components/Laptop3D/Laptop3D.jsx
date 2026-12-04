import { useEffect, useRef } from "react";
import "./Laptop3D.css";

const TEXT = "tanish@control-room:~$ whoami\n\n$ name: Tanish Chavan\n$ role: Full Stack Developer\n$ location: Navi Mumbai, India\n$ stack: JavaScript / Python / Java\n         Dart / React.js\n$ ";
const ROWS = [14, 14, 13, 12, 7];

export default function Laptop3D() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const canvas = el.querySelector(".l3d-canvas");
    const screen = el.querySelector("pre");
    const laptop = el.querySelector(".l3d-laptop");
    const keys = el.querySelectorAll(".l3d-row i");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
    };

    let n = 0;
    const type = () => {
      screen.textContent = TEXT.slice(0, ++n);
      if (n < TEXT.length) {
        const key = keys[Math.floor(Math.random() * keys.length)];
        key.classList.add("l3d-hit");
        later(() => key.classList.remove("l3d-hit"), 130);
        later(type, 55);
      } else later(() => { n = 0; type(); }, 6000);
    };
    if (calm) screen.textContent = TEXT;
    else { screen.textContent = ""; later(type, 2300); }

    const move = (e) => {
      if (calm) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      laptop.style.transform = `rotateX(${-14 - y * 14}deg) rotateY(${-22 + x * 40}deg)`;
    };
    window.addEventListener("pointermove", move);

    const observer = new ResizeObserver(() => {
      canvas.style.transform = `scale(${el.clientWidth / 900})`;
    });
    observer.observe(el);

    return () => {
      timers.forEach(clearTimeout);
      keys.forEach((key) => key.classList.remove("l3d-hit"));
      window.removeEventListener("pointermove", move);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="l3d-root" ref={root} aria-label="3D laptop showing Tanish Chavan, Full Stack Developer" role="img">
      <div className="l3d-canvas">
        <div className="l3d-stage">
          <div className="l3d-fit">
            <div className="l3d-shadow" />
            <div className="l3d-float">
              <div className="l3d-laptop">
                <div className="l3d-base">
                  <div className="l3d-keys">
                    {ROWS.map((count, row) => (
                      <div className="l3d-row" key={row}>
                        {Array.from({ length: count }, (_, i) => <i key={i} className={row === 4 && i === 3 ? "l3d-space" : undefined} />)}
                      </div>
                    ))}
                  </div>
                  <div className="l3d-pad" />
                  <div className="l3d-front" />
                  <div className="l3d-side l3d-l" />
                  <div className="l3d-side l3d-r" />
                </div>
                <div className="l3d-lid">
                  <div className="l3d-face l3d-screen">
                    <div className="l3d-display">
                      <div className="l3d-bar"><b /><b /><b /><span>IDENTITY.SYS</span></div>
                      <pre />
                    </div>
                  </div>
                  <div className="l3d-face l3d-back">TC</div>
                </div>
              </div>
            </div>
            <div className="l3d-chip" style={{ left: -10, top: 60 }}>React.js</div>
            <div className="l3d-chip" style={{ right: -20, top: 25, animationDelay: "-1.5s" }}>Node.js</div>
            <div className="l3d-chip" style={{ right: -30, top: 250, animationDelay: "-3s" }}>MongoDB</div>
          </div>
        </div>
        <div className="l3d-note">Move your mouse or finger to rotate</div>
      </div>
    </div>
  );
}

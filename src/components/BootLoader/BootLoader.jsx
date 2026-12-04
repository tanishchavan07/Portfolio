import { useEffect, useRef, useState } from "react";
import "./BootLoader.css";

export const BOOT_LOADER_SESSION_KEY = "portfolio-ignition-loader-seen";

const LOADER_DURATION = 2700;
const EXIT_DURATION = 400;

export default function BootLoader({ onComplete }) {
  const skipRef = useRef(() => {});
  const onCompleteRef = useRef(onComplete);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [exiting, setExiting] = useState(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    window.sessionStorage.setItem(BOOT_LOADER_SESSION_KEY, "true");

    let completionTimeout = 0;
    let loaderTimeout = 0;
    let hasStartedExit = false;

    const beginExit = () => {
      if (hasStartedExit) return;
      hasStartedExit = true;
      setExiting(true);
      completionTimeout = window.setTimeout(() => onCompleteRef.current(), EXIT_DURATION);
    };
    skipRef.current = beginExit;

    loaderTimeout = window.setTimeout(beginExit, reducedMotion ? 350 : LOADER_DURATION);

    return () => {
      window.clearTimeout(completionTimeout);
      window.clearTimeout(loaderTimeout);
      skipRef.current = () => {};
    };
  }, [reducedMotion]);

  return (
    <div
      className={`portfolio-loader${exiting ? " portfolio-loader--exiting" : ""}${reducedMotion ? " portfolio-loader--reduced" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="portfolio-loader__cube-wrap" aria-hidden="true">
        <div className="portfolio-loader__cube">
          <div className="portfolio-loader__face portfolio-loader__face--front">TC</div>
          <div className="portfolio-loader__face portfolio-loader__face--back">TC</div>
          <div className="portfolio-loader__face portfolio-loader__face--right">&lt;/&gt;</div>
          <div className="portfolio-loader__face portfolio-loader__face--left">&lt;/&gt;</div>
          <div className="portfolio-loader__face portfolio-loader__face--top">&#123; &#125;</div>
          <div className="portfolio-loader__face portfolio-loader__face--bottom">&#123; &#125;</div>
          <div className="portfolio-loader__core-wrap">
            <div className="portfolio-loader__core">
              <i className="portfolio-loader__core-face portfolio-loader__core-face--front" />
              <i className="portfolio-loader__core-face portfolio-loader__core-face--back" />
              <i className="portfolio-loader__core-face portfolio-loader__core-face--right" />
              <i className="portfolio-loader__core-face portfolio-loader__core-face--left" />
              <i className="portfolio-loader__core-face portfolio-loader__core-face--top" />
              <i className="portfolio-loader__core-face portfolio-loader__core-face--bottom" />
            </div>
          </div>
        </div>
      </div>
      <button className="portfolio-loader__skip" type="button" onClick={() => skipRef.current()}>
        Skip
      </button>
    </div>
  );
}

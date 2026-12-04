import { useEffect, useState } from "react";
import { CONTENT, PROFILE } from "../../data/portfolio";
import Icon from "../Icon";
import "./Footer.css";

const indiaTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function Footer() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className="control-footer">
      <div className="control-footer__status" aria-label="System status">
        <span><i />{CONTENT.footer.status}</span>
        <span className="control-footer__time-label"><Icon name="clock" size={13} />{CONTENT.footer.timeLabel}</span>
        <time dateTime={now.toISOString()}>{indiaTime.format(now)}</time>
      </div>
      <div className="control-footer__bottom">
        <a className="control-footer__brand" href="#hero" aria-label="Tanish Chavan, back to top">TC<span>.</span></a>
        <p>© {now.getFullYear()} {PROFILE.name}</p>
        <a className="control-footer__top" href="#hero">{CONTENT.footer.backToTop}<Icon name="up" size={15} /></a>
      </div>
    </footer>
  );
}

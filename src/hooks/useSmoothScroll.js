import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useSmoothScroll() {
  useEffect(() => {
    let lenis;
    let tick;

    const stop = () => {
      if (!lenis) return;
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = undefined;
      tick = undefined;
    };

    const updateScrollTrigger = () => ScrollTrigger.update();
    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      lenis = new Lenis({ autoRaf: false, anchors: true, smoothWheel: true });
      lenis.on("scroll", updateScrollTrigger);
      tick = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      ScrollTrigger.refresh();
    };

    start();
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreferenceChange = () => {
      stop();
      start();
    };
    motionPreference.addEventListener?.("change", onPreferenceChange);
    return () => {
      motionPreference.removeEventListener?.("change", onPreferenceChange);
      stop();
    };
  }, []);
}

import { useEffect } from "react";
import { initHero } from "./hero-runtime";

export function AmHero() {
  useEffect(() => {
    const start = () => initHero();
    if ("requestIdleCallback" in window) {
      requestIdleCallback(start, { timeout: 2500 });
    } else {
      setTimeout(start, 1200);
    }
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-sticky">
        <canvas className="hero-canvas" id="heroCanvas" aria-hidden="true" />
        <div className="hero-left">
          <p className="mb-3 text-xs tracking-[0.22em] text-[#ce1241]">PRINCIPLES OF ENGINEERING</p>
          <h1 className="hero-title">
            <span className="hero-title-static hero-title-wrap">Arnav Mehta Engineering Portfolio</span>
          </h1>
        </div>
      </div>
      <div className="scroll-spacer" id="spacer" />
    </section>
  );
}

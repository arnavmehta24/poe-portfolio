import { useEffect } from "react";
import { initHero } from "./hero-runtime";

const PHRASES = [
  "gearboxes",
  "winches",
  "beaker holders",
  "latches",
  "coast tests",
  "gear ratios",
  "RPM and torque",
];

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
            <span className="sr-only">Arnav Mehta —</span>
            <span className="hero-title-static">I measure</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
            I take one part of a machine and check it with a measurement. Last year in Introduction to Engineering Design I
            learned computer-aided design, a dial caliper, and how one bad dimension forces a remodel.
          </p>
        </div>
        <div className="hero-right">
          <div className="hero-list" id="carousel">
            {PHRASES.map((phrase, index) => (
              <div
                key={phrase}
                className={`hero-item ${index === 0 ? "active" : "inactive"}`}
                data-text={phrase}
              >
                {phrase}
              </div>
            ))}
          </div>
          <div className="highlight-box" id="highlightBox" aria-hidden="true" />
        </div>
      </div>
      <div className="scroll-spacer" id="spacer" />
    </section>
  );
}
import { useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import StaggeredGrid from "./StaggeredGrid";
import { initTextGlitch } from "./text-glitch";

export function AmProfileSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const container = bgRef.current;
    if (!container || mountedRef.current) return;
    mountedRef.current = true;

    let root: Root | undefined;
    root = createRoot(container);
    root.render(<StaggeredGrid />);

    initTextGlitch({
      selector: "#glitchText",
      text: "Arnav Mehta",
      glitchColor1: "#00fff9",
      glitchColor2: "#ff00c1",
      glitchIntensity: 90,
      glitchSpeed: 3.0,
      smoothness: 10,
      animationMode: "continuous",
      glitchStyle: "rgbSplit",
    });

    return () => {
      root?.unmount();
      mountedRef.current = false;
    };
  }, []);

  return (
    <section className="profile" id="profile">
      <div ref={bgRef} className="profile-bg-root" />
      <div className="profile-container">
        <h2 className="profile-headline" id="glitchText">
          Arnav Mehta
        </h2>
        <p className="profile-body">
          Principles of Engineering portfolio. I own one subsystem at a time, run the test, and write down what the number
          did and did not prove.
        </p>
      </div>
    </section>
  );
}
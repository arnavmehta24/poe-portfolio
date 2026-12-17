import Marquee from "./Marquee";
import MarqueeCube from "./MarqueeCube";
import ErrorBoundary from "./ErrorBoundary";

export function AmMarqueeBand() {
  return (
    <section className="contact2" aria-label="Portfolio marquee">
      <div className="contact2-marquee-band">
        <Marquee
          text="Rough terrain tractor — Winch retrofit — Beaker challenge — Gearbox tests —"
          repeat={3}
          duration={44}
        />
        <div className="contact2-cube-layer" aria-hidden="true">
          <ErrorBoundary fallback={null}>
            <MarqueeCube />
          </ErrorBoundary>
        </div>
      </div>
    </section>
  );
}
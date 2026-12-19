import { useEffect, useRef, type ReactNode } from "react";

export function ProjectScroll({ children }: { children: ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      if (!paused.current) {
        node.scrollLeft += delta * 0.045;
        const loopAt = node.scrollWidth / 2;
        if (loopAt > 0 && node.scrollLeft >= loopAt) node.scrollLeft -= loopAt;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={scroller}
      className="project-scroll"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <div className="project-scroll-track">
        {children}
        <div className="project-scroll-track" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

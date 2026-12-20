import { useEffect, useRef, type ReactNode } from "react";

export function ProjectScroll({ children }: { children: ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const step = () => {
      if (paused.current) return;
      const width = node.clientWidth;
      const loopAt = node.scrollWidth / 2;
      if (width <= 0 || loopAt <= 0) return;
      const next = Math.round(node.scrollLeft / width) * width + width;
      if (next >= loopAt) {
        node.scrollLeft = next - loopAt;
        return;
      }
      node.scrollTo({ left: next, behavior: "smooth" });
    };

    const timer = window.setInterval(step, 2800);
    return () => window.clearInterval(timer);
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

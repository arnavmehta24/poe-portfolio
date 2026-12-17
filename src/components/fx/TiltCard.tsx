import { useRef } from "react";

export function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    node.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  }

  function leave() {
    if (ref.current) ref.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  }

  return (
    <div className="[perspective:900px]" onMouseMove={move} onMouseLeave={leave}>
      <div
        ref={ref}
        className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl transition-transform duration-200"
      >
        {children}
      </div>
    </div>
  );
}

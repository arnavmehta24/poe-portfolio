import { useEffect, useRef, useState, type ReactNode } from "react";

type FocusLensProps = {
  children: ReactNode;
  zoom?: number;
  diameter?: number;
};

export function FocusLens({ children, zoom = 2.4, diameter = 168 }: FocusLensProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const frame = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const lens = lensRef.current;
    if (!root || !lens) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = lens.getContext("2d");
    if (!ctx) return;

    const hovering = { current: false };

    const draw = () => {
      frame.current = 0;
      const source = root.querySelector("canvas:not(.focus-lens)") as HTMLCanvasElement | null;
      if (!source) {
        if (hovering.current) frame.current = requestAnimationFrame(draw);
        return;
      }

      const ease = reduce ? 1 : 0.22;
      pointer.current.x += (pointer.current.tx - pointer.current.x) * ease;
      pointer.current.y += (pointer.current.ty - pointer.current.y) * ease;

      const rect = root.getBoundingClientRect();
      const x = pointer.current.x;
      const y = pointer.current.y;
      lens.style.transform = `translate3d(${x - diameter / 2}px, ${y - diameter / 2}px, 0)`;

      const scaleX = source.width / Math.max(rect.width, 1);
      const scaleY = source.height / Math.max(rect.height, 1);
      const srcW = (diameter / zoom) * scaleX;
      const srcH = (diameter / zoom) * scaleY;
      const srcX = x * scaleX - srcW / 2;
      const srcY = y * scaleY - srcH / 2;

      ctx.clearRect(0, 0, lens.width, lens.height);
      ctx.save();
      ctx.beginPath();
      ctx.arc(lens.width / 2, lens.height / 2, lens.width / 2 - 2, 0, Math.PI * 2);
      ctx.clip();
      try {
        ctx.drawImage(source, srcX, srcY, srcW, srcH, 0, 0, lens.width, lens.height);
      } catch {
        // The WebGL canvas may not be readable for one frame.
      }
      ctx.restore();

      ctx.beginPath();
      ctx.arc(lens.width / 2, lens.height / 2, lens.width / 2 - 3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lens.width / 2, lens.height / 2, lens.width / 2 - 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(180, 220, 255, 0.35)";
      ctx.lineWidth = 6;
      ctx.stroke();

      if (hovering.current) {
        frame.current = requestAnimationFrame(draw);
      }
    };

    const move = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.current.tx = event.clientX - rect.left;
      pointer.current.ty = event.clientY - rect.top;
      if (!frame.current) frame.current = requestAnimationFrame(draw);
    };

    const enter = (event: PointerEvent) => {
      hovering.current = true;
      setActive(true);
      const rect = root.getBoundingClientRect();
      pointer.current.x = event.clientX - rect.left;
      pointer.current.y = event.clientY - rect.top;
      pointer.current.tx = pointer.current.x;
      pointer.current.ty = pointer.current.y;
      if (!frame.current) frame.current = requestAnimationFrame(draw);
    };

    const leave = () => {
      hovering.current = false;
      setActive(false);
    };

    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame.current);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [diameter, zoom]);

  const size = Math.round(diameter * 2);

  return (
    <div ref={rootRef} className="focus-lens-root">
      {children}
      <canvas
        ref={lensRef}
        className={`focus-lens${active ? " is-on" : ""}`}
        width={size}
        height={size}
        style={{ width: diameter, height: diameter }}
        aria-hidden="true"
      />
      <span className={`focus-lens-badge${active ? " is-on" : ""}`}>{zoom.toFixed(1)}x</span>
    </div>
  );
}

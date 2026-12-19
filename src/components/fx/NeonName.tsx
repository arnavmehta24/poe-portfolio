import { useEffect, useRef } from "react";

const HEAT = ["#ffc9f4", "#ea6fe0", "#d351b6", "#a6f3fa", "#6fd6f7", "#5aaef0", "#2b4bb8"];

export function NeonName({ text = "Arnav Mehta" }: { text?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5, inside: false };
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const intro = reduce ? 1 : Math.min(t / 1.15, 1);
      const driftX = pointer.inside ? pointer.x : 0.5 + Math.sin(t * 0.7) * 0.28;
      const driftY = pointer.inside ? pointer.y : 0.52 + Math.cos(t * 0.55) * 0.18;

      ctx.save();
      ctx.globalAlpha = intro;
      ctx.font = `700 ${Math.min(width * 0.2, 112)}px "Great Vibes", "Segoe Script", cursive`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cx = width / 2;
      const cy = height / 2 + 6;

      for (let i = 6; i >= 1; i -= 1) {
        ctx.shadowColor = HEAT[i % HEAT.length];
        ctx.shadowBlur = 10 + i * 8;
        ctx.fillStyle = HEAT[i % HEAT.length];
        ctx.globalAlpha = intro * (0.08 + i * 0.03);
        ctx.fillText(text, cx, cy);
      }

      const gradient = ctx.createLinearGradient(0, cy - 40, width, cy + 40);
      gradient.addColorStop(0, "#ffc9f4");
      gradient.addColorStop(0.35, "#a6f3fa");
      gradient.addColorStop(0.7, "#6fd6f7");
      gradient.addColorStop(1, "#ea6fe0");
      ctx.shadowColor = "#a6f3fa";
      ctx.shadowBlur = 18;
      ctx.globalAlpha = intro;
      ctx.fillStyle = gradient;
      ctx.fillText(text, cx, cy);

      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "lighter";
      const hx = driftX * width;
      const hy = driftY * height;
      const heat = ctx.createRadialGradient(hx, hy, 8, hx, hy, Math.max(width, height) * 0.28);
      heat.addColorStop(0, "rgba(255, 201, 244, 0.55)");
      heat.addColorStop(0.45, "rgba(111, 214, 247, 0.18)");
      heat.addColorStop(1, "rgba(18, 22, 70, 0)");
      ctx.fillStyle = heat;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    document.fonts?.ready.then(resize).catch(() => undefined);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div className="neon-name">
      <canvas ref={canvasRef} className="neon-name-canvas" aria-hidden="true" />
      <span className="sr-only">{text}</span>
    </div>
  );
}

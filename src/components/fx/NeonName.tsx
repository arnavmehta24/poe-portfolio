import { useEffect, useRef } from "react";

const HEAT = ["#f4efe8", "#f0c4c0", "#e07a86", "#ce1241", "#9a0e32", "#f4efe8", "#ce1241"];
const GLOW_PAD = 220;

export function NeonName({ text = "Arnav Mehta" }: { text?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    let boxW = 0;
    let boxH = 0;
    const pointer = { x: 0.5, y: 0.5, inside: false };
    const start = performance.now();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      boxW = Math.max(rect.width, 1);
      boxH = Math.max(rect.height, 1);
      width = boxW + GLOW_PAD * 2;
      height = boxH + GLOW_PAD * 2;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const intro = reduce ? 1 : Math.min(t / 1.15, 1);
      const driftX = pointer.inside ? pointer.x : 0.5 + Math.sin(t * 0.7) * 0.22;
      const driftY = pointer.inside ? pointer.y : 0.52 + Math.cos(t * 0.55) * 0.14;

      ctx.save();
      ctx.globalAlpha = intro;
      ctx.font = `700 ${Math.min(boxW * 0.2, 112)}px "Great Vibes", "Segoe Script", cursive`;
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

      const gradient = ctx.createLinearGradient(cx - boxW * 0.35, cy - 40, cx + boxW * 0.35, cy + 40);
      gradient.addColorStop(0, "#f4efe8");
      gradient.addColorStop(0.4, "#f0c4c0");
      gradient.addColorStop(0.75, "#ce1241");
      gradient.addColorStop(1, "#f4efe8");
      ctx.shadowColor = "#ce1241";
      ctx.shadowBlur = 18;
      ctx.globalAlpha = intro;
      ctx.fillStyle = gradient;
      ctx.fillText(text, cx, cy);

      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "lighter";
      const hx = GLOW_PAD + driftX * boxW;
      const hy = GLOW_PAD + driftY * boxH;
      const heat = ctx.createRadialGradient(hx, hy, 8, hx, hy, Math.min(boxW, boxH) * 0.72);
      heat.addColorStop(0, "rgba(244, 239, 232, 0.28)");
      heat.addColorStop(0.4, "rgba(206, 18, 65, 0.16)");
      heat.addColorStop(1, "rgba(206, 18, 65, 0)");
      ctx.fillStyle = heat;
      ctx.beginPath();
      ctx.arc(hx, hy, Math.min(boxW, boxH) * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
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
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    document.fonts?.ready.then(resize).catch(() => undefined);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="neon-name">
      <canvas ref={canvasRef} className="neon-name-canvas" aria-hidden="true" />
      <span className="sr-only">{text}</span>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

export type ShelfProject = {
  title: string;
  src: string;
  alt: string;
  caption: string;
  body: string;
  skills: string;
  href?: string;
};

const GAP = 13;
const HOLD_MS = 4000;
const SLIDE_MS = 1000;
const EASE = "cubic-bezier(0.645, 0.045, 0.355, 1)";
const EASE_INTERRUPTED = "cubic-bezier(0.23, 1, 0.32, 1)";

function tileSizes(vw: number, vh: number) {
  const base =
    vw >= 1441
      ? { lw: 1250, lh: 668, sw: 470, sh: 264, pad: 70 }
      : vw <= 734
        ? { lw: 275, lh: 496, sw: 188, sh: 254, pad: 15 }
        : vw <= 1068
          ? { lw: 688, lh: 367, sw: 188, sh: 254, pad: 34 }
          : { lw: 930, lh: 523, sw: 417, sh: 234, pad: 48 };
  const budget = Math.max(460, vh - 250);
  const stack = base.lh + base.sh + GAP;
  if (stack <= budget) return base;
  const scale = budget / stack;
  return {
    lw: Math.round(base.lw * scale),
    lh: Math.round(base.lh * scale),
    sw: Math.round(base.sw * scale),
    sh: Math.round(base.sh * scale),
    pad: Math.max(16, Math.round(base.pad * scale)),
  };
}

function CardFace({
  project,
  width,
  height,
  pad,
  active,
  large,
  onOpenHover,
  onSelect,
}: {
  project: ShelfProject;
  width: number;
  height: number;
  pad: number;
  active: boolean;
  large: boolean;
  onOpenHover?: (hovering: boolean) => void;
  onSelect?: () => void;
}) {
  return (
    <figure className="flex h-full flex-col overflow-hidden bg-black text-white" style={{ width, height }}>
      <div className="relative min-h-0 flex-1 bg-[#1d1d1f]">
        {!large && onSelect ? (
          <button type="button" className="absolute inset-0 z-10 cursor-pointer" aria-label={project.title} onClick={onSelect} />
        ) : null}
        <img src={asset(project.src)} alt={project.alt} className="absolute inset-0 h-full w-full object-contain" />
      </div>
      <figcaption
        className="shrink-0"
        style={{ padding: large ? `16px ${pad}px 18px` : "10px 12px 12px" }}
      >
        <span className={`block font-semibold tracking-tight ${large ? "text-2xl" : "text-sm leading-5"}`}>{project.title}</span>
        <span className={`mt-1 block text-white/75 ${large ? "text-xs" : "text-[11px] leading-4"}`}>{project.caption}</span>
        {large ? (
          <span
            className="block overflow-hidden"
            style={{
              maxHeight: active ? 220 : 0,
              marginTop: active ? 8 : 0,
              opacity: active ? 1 : 0,
              pointerEvents: active ? "auto" : "none",
              transition: "max-height 600ms ease, opacity 600ms ease, margin-top 600ms ease",
            }}
          >
            <span className="block max-w-3xl text-sm leading-5 text-white/90">{project.body}</span>
            <span className="mt-1 block text-xs text-white/60">{project.skills}</span>
            {project.href ? (
              <a
                href={project.href}
                className="mt-3 inline-flex rounded-full bg-[#f5f5f7] px-[21px] py-[11px] text-sm text-black no-underline"
                onMouseEnter={() => onOpenHover?.(true)}
                onMouseLeave={() => onOpenHover?.(false)}
                onFocus={() => onOpenHover?.(true)}
                onBlur={() => onOpenHover?.(false)}
              >
                Read the case study
              </a>
            ) : null}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

function Filmstrip({
  projects,
  pos,
  animate,
  ease,
  cardW,
  cardH,
  pad,
  viewportW,
  large,
  onOpenHover,
  onSelect,
  onSettle,
}: {
  projects: ShelfProject[];
  pos: number;
  animate: boolean;
  ease: string;
  cardW: number;
  cardH: number;
  pad: number;
  viewportW: number;
  large: boolean;
  onOpenHover?: (hovering: boolean) => void;
  onSelect?: (index: number) => void;
  onSettle?: () => void;
}) {
  const n = projects.length;
  const step = cardW + GAP;
  const loop = [...projects, ...projects, ...projects];
  const x = viewportW / 2 - cardW / 2 - pos * step;

  return (
    <div className="overflow-hidden" style={{ marginTop: large ? 0 : GAP }}>
      <div
        style={{
          position: "relative",
          height: cardH,
          transform: `translate3d(${x}px, 0, 0)`,
          transition: animate ? `transform ${SLIDE_MS}ms ${ease}` : "none",
          willChange: "transform",
        }}
        onTransitionEnd={(event) => {
          if (event.propertyName !== "transform" || event.target !== event.currentTarget) return;
          onSettle?.();
        }}
      >
        {loop.map((project, index) => {
          const logical = index % n;
          const active = large && index === pos;
          return (
            <div key={`${project.title}-${index}`} className="absolute top-0" style={{ left: index * step }}>
              <CardFace
                project={project}
                width={cardW}
                height={cardH}
                pad={pad}
                active={active}
                large={large}
                onOpenHover={onOpenHover}
                onSelect={!large && onSelect ? () => onSelect(logical) : undefined}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectShelf({ projects }: { projects: ShelfProject[] }) {
  const n = projects.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const sliding = useRef(false);
  const posRef = useRef(n);
  const [vw, setVw] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));
  const [vh, setVh] = useState(() => (typeof window === "undefined" ? 900 : window.innerHeight));
  const [box, setBox] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));
  const [pos, setPos] = useState(n);
  const [animate, setAnimate] = useState(true);
  const [ease, setEase] = useState(EASE);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [epoch, setEpoch] = useState(0);

  const { lw, lh, sw, sh, pad } = tileSizes(vw, vh);
  const current = ((pos % n) + n) % n;
  posRef.current = pos;
  const paused = reduced || hoverPaused || !inView;

  useEffect(() => {
    const measure = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
      setBox(rootRef.current?.clientWidth || window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setEase(sliding.current ? EASE_INTERRUPTED : EASE);
      setAnimate(true);
      sliding.current = true;
      setPos((value) => value + 1);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [paused, epoch]);

  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate, pos]);

  function settle() {
    sliding.current = false;
    const value = posRef.current;
    if (value >= n * 2) {
      setAnimate(false);
      setPos(value - n);
    } else if (value < n) {
      setAnimate(false);
      setPos(value + n);
    }
  }

  function move(delta: number) {
    if (delta === 0) return;
    setEpoch((value) => value + 1);
    setEase(sliding.current ? EASE_INTERRUPTED : EASE);
    setAnimate(!reduced);
    sliding.current = true;
    setPos((value) => value + delta);
  }

  function goTo(index: number) {
    const forward = (index - current + n) % n;
    const backward = forward - n;
    const delta = Math.abs(backward) < forward ? backward : forward;
    move(delta);
  }

  return (
    <div ref={rootRef} className="relative pb-8">
      <Filmstrip
        projects={projects}
        pos={pos}
        animate={animate && !reduced}
        ease={ease}
        cardW={lw}
        cardH={lh}
        pad={pad}
        viewportW={box}
        large
        onOpenHover={setHoverPaused}
        onSettle={settle}
      />
      <Filmstrip
        projects={projects}
        pos={pos}
        animate={animate && !reduced}
        ease={ease}
        cardW={sw}
        cardH={sh}
        pad={14}
        viewportW={box}
        large={false}
        onSelect={goTo}
      />

      <div className="relative mt-[18px] flex h-9 items-center justify-center">
        <div role="tablist" aria-label="Projects" className="flex items-center gap-3">
          {projects.map((project, index) => {
            const selected = index === current;
            return (
              <button
                key={project.title}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={project.title}
                className="rounded-full bg-black/50"
                style={{ width: selected ? 32 : 8, height: 8, transition: "width 380ms ease" }}
                onClick={() => goTo(index)}
              />
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Next project"
          className="absolute right-4 flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black/80"
          onClick={() => move(1)}
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
            <path
              d="M7 4.5 13 10l-6 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

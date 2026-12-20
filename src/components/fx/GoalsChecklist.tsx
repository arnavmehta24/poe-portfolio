import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

const GOALS = [
  {
    text: "I want to work in mechanical engineering and as an AI researcher.",
    src: "images/goals-fields.jpg",
    alt: "A drawing table next to a computer training a neural network.",
  },
  {
    text: "I want to be an AI researcher, a Formula One engineer, and an entrepreneur.",
    src: "images/goals-careers.jpg",
    alt: "An AI researcher, a Formula One engineer, and an entrepreneur at a workbench.",
  },
  {
    text: "My path is mechanical engineering or AI.",
    src: "images/goals-paths.jpg",
    alt: "A split path between a mechanical workshop and an AI research lab.",
  },
];

export function GoalsChecklist() {
  const listRef = useRef<HTMLUListElement>(null);
  const [checkedCount, setCheckedCount] = useState(0);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setCheckedCount(GOALS.length);
      return;
    }

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        GOALS.forEach((_, index) => {
          timers.push(window.setTimeout(() => setCheckedCount(index + 1), 350 + index * 520));
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <ul ref={listRef} className="mt-10 space-y-3">
      {GOALS.map((goal, index) => {
        const checked = index < checkedCount;
        return (
          <li
            key={goal.text}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <img src={asset(goal.src)} alt={goal.alt} className="h-44 w-full object-cover sm:h-56" loading="lazy" decoding="async" />
            <p className="image-caption">This is an image of the goal.</p>
            <div className="flex items-start gap-4 px-4 py-4">
              <span className={`goal-check${checked ? " is-checked" : ""}`} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.2 16.7 19 7" />
                </svg>
              </span>
              <p className="text-sm leading-6 text-zinc-200">{goal.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

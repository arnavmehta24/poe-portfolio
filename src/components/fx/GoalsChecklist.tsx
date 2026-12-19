import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";

const GOALS = [
  {
    text: "Fields. Mechanical design, robotics, and test engineering.",
    src: "images/goals-fields.jpg",
    alt: "Illustration of mechanical design, a small robot, and a test lane.",
    caption: "Illustration of mechanical design, robotics, and test engineering. This is a generated picture, not a photo.",
  },
  {
    text: "Careers. Mechanical designer, robotics technician, or test engineer.",
    src: "images/goals-careers.jpg",
    alt: "Illustration of a mechanical designer, a robotics technician, and a test engineer.",
    caption: "Illustration of those three careers. This is a generated picture, not a photo.",
  },
  {
    text: "Paths. A mechanical engineering bachelor’s program, or a mechatronics program with more shop time. I have not picked a school.",
    src: "images/goals-paths.jpg",
    alt: "Illustration of a university study path and a workshop study path.",
    caption: "Illustration of a bachelor’s path and a shop-heavy path. This is a generated picture, not a photo. I have not picked a school.",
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
            <figure>
              <img src={asset(goal.src)} alt={goal.alt} className="h-44 w-full object-cover sm:h-56" loading="lazy" decoding="async" />
              <figcaption className="px-4 pt-3 text-xs text-zinc-500">{goal.caption}</figcaption>
            </figure>
            <div className="flex items-start gap-4 px-4 py-4">
              <span className={`goal-check${checked ? " is-checked" : ""}`} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5 9.2 16.7 19 7" />
                </svg>
              </span>
              <p className="text-sm leading-6 text-zinc-300">{goal.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

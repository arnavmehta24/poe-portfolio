import { useEffect, useMemo, useRef, useState } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type DayPage = { month: string; day: number; year: number };

function buildPages(): DayPage[] {
  const pages: DayPage[] = [];
  const cursor = new Date(2026, 11, 18);
  const end = new Date(2027, 4, 1);
  while (cursor <= end) {
    pages.push({
      month: MONTHS[cursor.getMonth()],
      day: cursor.getDate(),
      year: cursor.getFullYear(),
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return pages;
}

export function MayCalendar() {
  const pages = useMemo(() => buildPages(), []);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setIndex(pages.length - 1);
      setLanded(true);
      return;
    }

    let timer = 0;
    let flipTimer = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        let current = 0;
        const step = () => {
          if (current >= pages.length - 1) {
            setFlipping(false);
            setLanded(true);
            return;
          }
          setFlipping(true);
          flipTimer = window.setTimeout(() => {
            current += 1;
            setIndex(current);
            setFlipping(false);
            const remaining = pages.length - 1 - current;
            const delay = remaining > 40 ? 28 : remaining > 12 ? 48 : 90;
            timer = window.setTimeout(step, delay);
          }, 70);
        };

        timer = window.setTimeout(step, 280);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(flipTimer);
    };
  }, [pages.length]);

  const page = pages[index];
  const next = pages[Math.min(index + 1, pages.length - 1)];

  return (
    <div ref={rootRef} className="mt-12">
      <div className="may-calendar" aria-hidden="true">
        <div className="may-calendar-rings">
          <span />
          <span />
        </div>
        <div className={`may-calendar-page${flipping ? " is-flipping" : ""}`}>
          <div className="may-calendar-face may-calendar-front">
            <p className="may-calendar-month">{page.month}</p>
            <p className="may-calendar-day">{page.day}</p>
            <p className="may-calendar-year">{page.year}</p>
          </div>
          <div className="may-calendar-face may-calendar-back">
            <p className="may-calendar-month">{next.month}</p>
            <p className="may-calendar-day">{next.day}</p>
            <p className="may-calendar-year">{next.year}</p>
          </div>
        </div>
      </div>
      <div className={`mt-6 space-y-3 transition-opacity duration-500 ${landed ? "opacity-100" : "opacity-0"}`}>
        <p className="text-lg font-semibold text-white">By May, I will have the electromagnetic rail.</p>
        <p className="max-w-2xl text-sm leading-6 text-zinc-300">
          Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on
          the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which
          one was wrong.
        </p>
      </div>
    </div>
  );
}

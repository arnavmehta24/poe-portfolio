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

type DayPage = { month: string; day: number; year: number; stamp: number };

function buildPages(): DayPage[] {
  const pages: DayPage[] = [];
  const cursor = new Date(2026, 11, 18);
  const end = new Date(2027, 4, 1);
  while (cursor <= end) {
    pages.push({
      month: MONTHS[cursor.getMonth()],
      day: cursor.getDate(),
      year: cursor.getFullYear(),
      stamp: cursor.getTime(),
    });
    cursor.setDate(cursor.getDate() + 6);
  }
  const last = pages[pages.length - 1];
  if (!last || last.stamp !== end.getTime()) {
    pages.push({
      month: MONTHS[end.getMonth()],
      day: end.getDate(),
      year: end.getFullYear(),
      stamp: end.getTime(),
    });
  }
  return pages;
}

function PageFace({ page }: { page: DayPage }) {
  return (
    <>
      <p className="may-calendar-month">{page.month}</p>
      <p className="may-calendar-day">{page.day}</p>
      <p className="may-calendar-year">{page.year}</p>
    </>
  );
}

export function MayCalendar() {
  const pages = useMemo(() => buildPages(), []);
  const rootRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [falling, setFalling] = useState<DayPage[]>([]);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const node = calendarRef.current ?? rootRef.current;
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
    let fallTimer = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        let current = 0;
        const step = () => {
          if (current >= pages.length - 1) {
            setLanded(true);
            return;
          }
          const leaving = pages[current];
          current += 1;
          setFalling((pagesNow) => [...pagesNow, leaving]);
          setIndex(current);
          fallTimer = window.setTimeout(() => {
            setFalling((pagesNow) => pagesNow.filter((page) => page.stamp !== leaving.stamp));
          }, 1600);
          const remaining = pages.length - 1 - current;
          const delay = remaining > 8 ? 360 : remaining > 3 ? 420 : 520;
          timer = window.setTimeout(step, delay);
        };

        timer = window.setTimeout(step, 500);
      },
      { threshold: 0.28 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(fallTimer);
    };
  }, [pages]);

  const dropOpen = !landed || falling.length > 0;

  useEffect(() => {
    if (!landed || falling.length > 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scrollTimer = window.setTimeout(() => {
      document.getElementById("rail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 480);

    return () => window.clearTimeout(scrollTimer);
  }, [landed, falling.length]);

  const page = pages[index];

  return (
    <div ref={rootRef} className="may-stage">
      <p className="may-calendar-label">By May, I want the rail ready to test.</p>
      <div ref={calendarRef} className="may-calendar" aria-hidden="true">
        <div className="may-calendar-rings">
          <span />
          <span />
        </div>
        <div className="may-calendar-stack">
          <div className="may-calendar-face may-calendar-under">
            <PageFace page={page} />
          </div>
          {falling.map((sheet) => (
            <div
              key={sheet.stamp}
              className={`may-calendar-face may-calendar-falling${sheet.day % 2 ? " is-alt" : ""}`}
            >
              <PageFace page={sheet} />
            </div>
          ))}
        </div>
      </div>
      <div className={`may-calendar-drop${dropOpen ? "" : " is-closed"}`} aria-hidden="true" />
    </div>
  );
}

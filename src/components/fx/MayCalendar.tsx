import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/assets";
import { FocusLens } from "@/components/fx/FocusLens";

const RailScene = lazy(() =>
  import("@/components/fx/RailScene").then((module) => ({ default: module.RailScene })),
);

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
          }, 1180);
          const remaining = pages.length - 1 - current;
          const delay = remaining > 8 ? 360 : remaining > 3 ? 420 : 520;
          timer = window.setTimeout(step, delay);
        };

        timer = window.setTimeout(step, 500);
      },
      { threshold: 0.32 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(fallTimer);
    };
  }, [pages]);

  const page = pages[index];
  const nearMay = page.month === "April" || page.month === "May" || landed;

  return (
    <div ref={rootRef} className="may-stage">
      <div ref={calendarRef} className="may-calendar" aria-hidden="true">
        <div className="may-calendar-rings">
          <span />
          <span />
        </div>
        <div className="may-calendar-stack">
          <div className="may-calendar-face may-calendar-under">
            <PageFace page={page} />
          </div>
          {falling.map((sheet, sheetIndex) => (
            <div
              key={sheet.stamp}
              className={`may-calendar-face may-calendar-falling${sheetIndex % 2 ? " is-alt" : ""}`}
            >
              <PageFace page={sheet} />
            </div>
          ))}
        </div>
        <div className="may-calendar-drop" />
      </div>

      <figure className={`may-rail-figure${nearMay ? " is-in" : ""}`}>
        <img
          src={asset("images/rail-illustr.jpg")}
          alt="Illustration of a magnetic unloading rail with magnets and a centerline tape."
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          Illustration of the electromagnetic rail. This is a generated picture, not a photo of a real rail.
        </figcaption>
      </figure>

      <div className={`may-copy${landed ? " is-in" : ""}`}>
        <p className="text-lg font-semibold text-white">By May, I will have the electromagnetic rail.</p>
        <p className="max-w-2xl text-sm leading-6 text-zinc-300">
          Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on
          the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which
          one was wrong.
        </p>
      </div>

      <div className="may-rail-model">
        <p className="mb-3 text-xs tracking-[0.16em] text-zinc-500">3D MODEL OF THE RAIL. MOVE THE LENS TO INSPECT IT.</p>
        <FocusLens>
          <Suspense fallback={<div className="may-rail-fallback" />}>
            <RailScene />
          </Suspense>
        </FocusLens>
        <p className="mt-2 text-xs text-zinc-500">
          Original 3D model of a magnetic unloading rail with magnets and tape on the centerline. It is a model, not a photo
          of a real rail.
        </p>
      </div>
    </div>
  );
}

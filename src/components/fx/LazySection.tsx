import { useEffect, useRef, useState, type ReactNode } from "react";

type LazySectionProps = {
  id: string;
  className?: string;
  minHeight?: string;
  children: ReactNode;
};

export function LazySection({ id, className, minHeight = "70vh", children }: LazySectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (ready) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setReady(true);
        observer.disconnect();
      },
      { rootMargin: "280px 0px", threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <section
      id={id}
      ref={ref}
      className={className}
      style={ready ? undefined : { minHeight }}
    >
      {ready ? children : null}
    </section>
  );
}

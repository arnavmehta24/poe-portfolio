import { useEffect, useRef } from "react";
import { asset } from "@/lib/assets";

function Illustration({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="case-figure">
      <img src={asset(src)} alt={alt} className="w-full rounded-xl" loading="lazy" decoding="async" />
      <figcaption className="mt-2 text-xs leading-5 text-zinc-500">{caption}</figcaption>
    </figure>
  );
}

export function CaseStudy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const measure = () => {
      if (reduceMotion.matches) {
        section.style.height = "";
        return;
      }
      const viewH = window.innerHeight - 72;
      section.style.height = `${Math.max(track.scrollHeight + viewH * 0.35, window.innerHeight * 2.4)}px`;
    };

    const apply = () => {
      frame = 0;
      if (reduceMotion.matches) {
        track.style.transform = "";
        return;
      }

      const viewH = window.innerHeight - 72;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1);
      const maxX = Math.max(track.scrollWidth - window.innerWidth + window.innerWidth * 0.08, window.innerWidth * 0.22);
      const maxY = Math.max(track.scrollHeight - viewH, 0);
      track.style.transform = `translate3d(${-progress * maxX}px, ${-progress * maxY}px, 0)`;

      section.querySelectorAll<HTMLElement>(".case-figure").forEach((figure) => {
        const box = figure.getBoundingClientRect();
        if (box.top < window.innerHeight * 0.88 && box.bottom > 80) {
          figure.classList.add("is-in");
        }
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(apply);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduceMotion.addEventListener("change", onResize);
    track.querySelectorAll("img").forEach((image) => {
      image.addEventListener("load", onResize);
    });

    const figures = section.querySelectorAll<HTMLElement>(".case-figure");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
    );
    figures.forEach((figure) => observer.observe(figure));

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduceMotion.removeEventListener("change", onResize);
      track.querySelectorAll("img").forEach((image) => {
        image.removeEventListener("load", onResize);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={sectionRef} className="case-diagonal">
      <div className="case-diagonal-sticky">
        <div ref={trackRef} className="case-diagonal-track">
          <article className="case-panel case-panel-0">
            <p className="text-xs tracking-[0.2em] text-[#ce1241]">FEATURED</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">Rough terrain tractor</h2>
            <img
              className="mt-6 w-full rounded-xl"
              src={asset("images/tractor-test.png")}
              alt="Flat-ground test of motor RPM, power, and torque."
              loading="lazy"
              decoding="async"
            />
            <Illustration
              src="images/tractor-illustr-machine.png"
              alt="Illustration of a compact Team F1 rough terrain tractor."
              caption="Illustration of the Team F1 rough terrain tractor. This is a generated picture, not a photo of the real robot."
            />
          </article>

          <article className="case-panel case-panel-1">
            <h3 className="text-lg font-semibold text-white">Challenge and my role</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-300">
              The tractor has to cross speed bumps, a rock garden, and a log, fast and straight. I owned the gearbox. Ishaan owned the chassis and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. The frame is 33 by 29 by 12 cm and the tractor weighs 3.2 kg. Rear wheels are 12 cm.
            </p>
            <Illustration
              src="images/tractor-illustr-frame.png"
              alt="Illustration of the 33 by 29 by 12 cm frame, 3.2 kg mass, and 12 cm rear wheels."
              caption="Illustration of the frame size, 3.2 kg mass, and 12 cm rear wheels. This is a generated picture, not a photo of the real robot."
            />
          </article>

          <article className="case-panel case-panel-2">
            <h3 className="text-lg font-semibold text-white">Concepts</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-300">
              The VEX V5 motor has an 18:1 cartridge. In the flat test the brain read about 60 RPM at the motor. I added one stage: 24 teeth driving 60 teeth, so the ratio is 2.5. They mesh directly, so the axle spins opposite the motor. Ideal wheel torque is about 3.7 N·m if the motor torque is 1.47 N·m and the gears are perfect. I did not measure gear loss, so 3.7 N·m is a ceiling.
            </p>
            <Illustration
              src="images/tractor-illustr-motor.png"
              alt="Illustration of a VEX V5 motor with an 18:1 cartridge and a 24-tooth gear."
              caption="Illustration of the VEX V5 motor, 18:1 cartridge, and 24-tooth gear. This is a generated picture, not a photo of the real robot."
            />
            <Illustration
              src="images/tractor-illustr-gears.png"
              alt="Illustration of a 24-tooth gear driving a 60-tooth gear with opposite spin."
              caption="Illustration of the 24-tooth to 60-tooth direct mesh, 2.5:1, opposite spin. This is a generated picture, not a photo of the real robot."
            />
            <img
              className="mt-4 w-full rounded-xl"
              src={asset("images/tractor-gears.png")}
              alt="Diagram of the 2.5 to 1 gear train."
              loading="lazy"
              decoding="async"
            />
            <p className="mt-2 text-xs text-zinc-500">Figure. Rear drive, 2.5:1, and a 3.2 kg frame.</p>
          </article>

          <article className="case-panel case-panel-3">
            <h3 className="text-lg font-semibold text-white">Evidence</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-7 text-zinc-300">
              <li>Motor RPM: 60 wheels up, 61 on the ground</li>
              <li>Power: 9.24 W up, 9.32 W on the ground</li>
              <li>Torque: 1.47 N·m up, 1.46 N·m on the ground</li>
              <li>Speed: 15.2 cm/s measured, about 15.3 predicted</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-zinc-300">
              A flat lane is a light load. The competition table was blank, so there is no race time here. Next time I would run a ramp or a sled. Ishaan would drive all four wheels. Krishna would zip-tie the cables before the first test.
            </p>
            <Illustration
              src="images/tractor-illustr-test.png"
              alt="Illustration of a flat-ground test showing motor RPM, power, and torque."
              caption="Illustration of the flat-ground RPM, power, and torque test. This is a generated picture, not a photo of the real robot."
            />
          </article>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { asset } from "@/lib/assets";

const PANELS = 6;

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
      const travel = Math.max(track.scrollWidth - window.innerWidth, window.innerWidth);
      section.style.height = `${window.innerHeight + travel}px`;
    };

    const apply = () => {
      frame = 0;
      if (reduceMotion.matches) {
        track.style.transform = "";
        return;
      }
      const rect = section.getBoundingClientRect();
      const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1);
      const maxX = Math.max(track.scrollWidth - window.innerWidth, 0);
      track.style.transform = `translate3d(${-progress * maxX}px, 0, 0)`;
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

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduceMotion.removeEventListener("change", onResize);
      track.querySelectorAll("img").forEach((image) => {
        image.removeEventListener("load", onResize);
      });
    };
  }, []);

  return (
    <div ref={sectionRef} className="case-scroll" data-panels={PANELS}>
      <div className="case-scroll-sticky">
        <div ref={trackRef} className="case-scroll-track">
          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Case study</p>
              <h2>Rough terrain tractor</h2>
              <p>
                Team F1 built a one-motor, rear-wheel-drive tractor. It had to cross speed bumps, a rock garden,
                and a log. I owned the gearbox.
              </p>
            </div>
            <img
              src={asset("images/slides/tractor-01.png")}
              alt="Team F1 tractor on a classroom table."
              loading="lazy"
              decoding="async"
            />
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">The challenge and my job</p>
              <h3>Get through three zones, fast and straight</h3>
              <p>
                The score is time times average distance from the centerline. A run stops at the finish, after
                5 seconds with no progress, if it tips over, or if it leaves the lane. Ishaan owned the chassis
                and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. I built the
                one-stage gearbox.
              </p>
            </div>
            <img
              src={asset("images/slides/tractor-02.png")}
              alt="The three rough-terrain zones and how the run is scored."
              loading="lazy"
              decoding="async"
            />
          </article>

          <article className="case-slide case-slide-split">
            <div className="case-slide-copy">
              <p className="case-kicker">Gearbox</p>
              <h3>24 teeth driving 60 teeth</h3>
              <p>
                The V5 motor has an 18:1 cartridge. I added one stage: 24 teeth driving 60 teeth. That is a
                2.5:1 reduction. The gears mesh directly, so the axle spins the other way from the motor.
                Wheel speed drops from 60 RPM at the motor to 24 RPM. Ideal wheel torque is about 3.7 N·m.
                Motor torque is 1.47 N·m. That 3.7 N·m assumes perfect gears, so the real torque is lower.
                I held the axles with rubber shaft collars.
              </p>
            </div>
            <div className="case-compose">
              <img
                src={asset("images/slides/tractor-03.png")}
                alt="Gear train I built: V5 motor, 24-tooth driver, 60-tooth driven gear, 12 cm rear wheels."
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("images/slides/tractor-05.png")}
                alt="First sketches of the tractor and the gear ratio."
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Build</p>
              <h3>Square steel frame, 33 by 29 by 12 cm</h3>
              <p>
                The frame is perforated C-channel and angle. The tractor weighs 3.2 kg. Rear wheels are 12 cm.
                The first wiring came loose. After that, the motor and sensor cables were zip-tied down. Next
                time I would zip-tie those cables before the first test.
              </p>
            </div>
            <div className="case-compose case-compose-photos">
              <img
                src={asset("images/slides/tractor-06.png")}
                alt="Square steel frame with the brain, battery, and motor on the cross plate."
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("images/slides/tractor-08.png")}
                alt="The finished tractor held up for a wheels-up check, then sitting on the classroom floor."
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Evidence</p>
              <h3>Flat ground barely loaded the tractor</h3>
              <ul>
                <li>Motor RPM: 60 wheels up, 61 on the ground</li>
                <li>Power: 9.24 W up, 9.32 W on the ground</li>
                <li>Torque: 1.47 N·m up, 1.46 N·m on the ground</li>
                <li>Speed: 15.2 cm/s measured, about 15.3 cm/s predicted</li>
              </ul>
              <p>
                Ground speed stayed within 3% of the 2.5:1 prediction, so the wheels did not slip much.
                A flat lane barely loads a 3.2 kg tractor. The competition table in the deck is blank.
                I have no race time to report.
              </p>
            </div>
            <img
              src={asset("images/slides/tractor-07.png")}
              alt="Wheels-up and ground test numbers, plus predicted versus actual ground speed."
              loading="lazy"
              decoding="async"
            />
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Next time</p>
              <h3>A harder test, earlier</h3>
              <p>
                Flat ground barely changed RPM, power, or torque. It did not show how much torque the tractor
                needs. Next time I would test on a ramp or a sled. Ishaan would drive all four wheels. Krishna
                would zip-tie the cables before the first test.
              </p>
            </div>
            <img
              src={asset("images/slides/tractor-16.png")}
              alt="My gearbox slide from the Team F1 deck."
              loading="lazy"
              decoding="async"
            />
          </article>
        </div>
      </div>
    </div>
  );
}

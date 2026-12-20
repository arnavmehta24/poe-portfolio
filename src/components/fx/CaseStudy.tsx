import { useEffect, useRef } from "react";
import { asset } from "@/lib/assets";

export function CaseStudy() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let locked = false;
    let unlockTimer = 0;

    const maxScroll = () => Math.max(node.scrollWidth - node.clientWidth, 0);

    const onWheel = (event: WheelEvent) => {
      if (reduceMotion.matches) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const max = maxScroll();
      const goingForward = event.deltaY > 0;
      const atStart = node.scrollLeft <= 1;
      const atEnd = node.scrollLeft >= max - 1;
      if ((goingForward && atEnd) || (!goingForward && atStart) || max <= 0) return;

      event.preventDefault();
      if (locked) return;
      locked = true;
      node.scrollBy({
        left: Math.sign(event.deltaY) * node.clientWidth,
        behavior: "smooth",
      });
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        locked = false;
      }, 480);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      window.clearTimeout(unlockTimer);
    };
  }, []);

  return (
    <div ref={scrollerRef} className="case-scroll" tabIndex={0}>
      <div className="case-scroll-track">
          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Case study</p>
              <h2>Rough terrain tractor</h2>
              <p className="case-skill">Hardware</p>
              <p>
                Team F1 built a one-motor, rear-wheel-drive tractor. It had to cross speed bumps, a rock garden,
                and a log. I owned the gearbox.
              </p>
              <p>
                I am most proud of the tractor. I spent a lot of time on it. The result was not what I wanted,
                but I tried my best, and I liked that project.
              </p>
            </div>
            <figure className="case-figure">
              <img
                src={asset("images/slides/tractor-01.png")}
                alt="Team F1 tractor on a classroom table."
                loading="lazy"
                decoding="async"
              />
              <figcaption className="image-caption">This is an image of the tractor.</figcaption>
            </figure>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">The challenge and my job</p>
              <h3>Get through three zones, fast and straight</h3>
              <p className="case-skill">Design</p>
              <p>
                The score is time times average distance from the centerline. A run stops at the finish, after
                5 seconds with no progress, if it tips over, or if it leaves the lane. Ishaan owned the chassis
                and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. I built the
                one-stage gearbox.
              </p>
            </div>
            <figure className="case-figure">
              <img
                src={asset("images/slides/tractor-02.png")}
                alt="The three rough-terrain zones and how the run is scored."
                loading="lazy"
                decoding="async"
              />
              <figcaption className="image-caption">This is an image of the challenge.</figcaption>
            </figure>
          </article>

          <article className="case-slide case-slide-split">
            <div className="case-slide-copy">
              <p className="case-kicker">Gearbox</p>
              <h3>24 teeth driving 60 teeth</h3>
              <p className="case-skill">Hardware</p>
              <p>
                The V5 motor has an 18:1 cartridge. I added one stage: 24 teeth driving 60 teeth. That is a
                2.5:1 reduction. The gears mesh directly, so the axle spins the other way from the motor.
                Wheel speed drops from 60 RPM at the motor to 24 RPM. Ideal wheel torque is about 3.7 N·m.
                Motor torque is 1.47 N·m. That 3.7 N·m assumes perfect gears, so the real torque is lower.
                I held the axles with rubber shaft collars.
              </p>
            </div>
            <div className="case-compose">
              <figure className="case-figure">
                <img
                  src={asset("images/slides/tractor-03.png")}
                  alt="Gear train I built: V5 motor, 24-tooth driver, 60-tooth driven gear, 12 cm rear wheels."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="image-caption">This is an image of the gear train.</figcaption>
              </figure>
              <figure className="case-figure">
                <img
                  src={asset("images/slides/tractor-05.png")}
                  alt="First sketches of the tractor and the gear ratio."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="image-caption">This is an image of the sketches.</figcaption>
              </figure>
            </div>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Build</p>
              <h3>Square steel frame, 33 by 29 by 12 cm</h3>
              <p className="case-skill">Hardware</p>
              <p>
                The frame is perforated C-channel and angle. The tractor weighs 3.2 kg. Rear wheels are 12 cm.
                The first wiring came loose. After that, the motor and sensor cables were zip-tied down. Next
                time I would zip-tie those cables before the first test.
              </p>
            </div>
            <div className="case-compose case-compose-photos">
              <figure className="case-figure">
                <img
                  src={asset("images/slides/tractor-06.png")}
                  alt="Square steel frame with the brain, battery, and motor on the cross plate."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="image-caption">This is an image of the build.</figcaption>
              </figure>
              <figure className="case-figure">
                <img
                  src={asset("images/slides/tractor-08.png")}
                  alt="The finished tractor held up for a wheels-up check, then sitting on the classroom floor."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="image-caption">This is an image of the tractor.</figcaption>
              </figure>
            </div>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Evidence</p>
              <h3>Flat ground barely loaded the tractor</h3>
              <p className="case-skill">Analysis</p>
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
            <figure className="case-figure">
              <img
                src={asset("images/slides/tractor-07.png")}
                alt="Wheels-up and ground test numbers, plus predicted versus actual ground speed."
                loading="lazy"
                decoding="async"
              />
              <figcaption className="image-caption">This is an image of the measurements.</figcaption>
            </figure>
          </article>

          <article className="case-slide">
            <div className="case-slide-copy">
              <p className="case-kicker">Next time</p>
              <h3>A harder test, earlier</h3>
              <p className="case-skill">Reflection</p>
              <p>
                Flat ground barely changed RPM, power, or torque. It did not show how much torque the tractor
                needs. Next time I would test on a ramp or a sled. Ishaan would drive all four wheels. Krishna
                would zip-tie the cables before the first test.
              </p>
              <p>
                This project made me more interested in engineering. It helped me see that engineering is more
                than a finished result. I learned to test an idea, check the numbers, and look at what the
                machine actually did.
              </p>
            </div>
            <figure className="case-figure">
              <img
                src={asset("images/slides/tractor-16.png")}
                alt="My gearbox slide from the Team F1 deck."
                loading="lazy"
                decoding="async"
              />
              <figcaption className="image-caption">This is an image of the gearbox.</figcaption>
            </figure>
          </article>
      </div>
    </div>
  );
}

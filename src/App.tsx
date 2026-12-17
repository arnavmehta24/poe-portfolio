import { useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { asset } from "@/lib/assets";

const nav = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "case", label: "Case study" },
  { id: "resume", label: "Resume" },
  { id: "goals", label: "Goals" },
];

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <img src={asset(src)} alt={alt} className="w-full" />
      <figcaption className="mt-2 text-center text-xs text-neutral-500">{caption}</figcaption>
    </figure>
  );
}

export function App() {
  const [active, setActive] = useState("top");

  return (
    <div className="min-h-screen text-black">
      <header className="sticky top-0 z-10 border-b border-transparent bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-[min(1180px,calc(100%-2.5rem))] items-center justify-between gap-6 py-5">
          <a href="#top" onClick={() => setActive("top")} className="display text-[22px] text-[#ce1241] no-underline">
            Arnav Mehta
          </a>
          <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-[13px]">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActive(item.id)}
                className={`text-black no-underline ${active === item.id ? "underline underline-offset-4" : "hover:underline hover:underline-offset-4"}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="mx-auto flex min-h-[70vh] w-[min(1100px,calc(100%-2.5rem))] flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="display text-[clamp(2.6rem,8vw,7rem)] whitespace-nowrap">Arnav Mehta</h1>
          <p className="mt-8 text-sm font-semibold tracking-[0.14em] uppercase">
            Principles of Engineering
            <br />
            Gear trains · Measured tests
          </p>
        </section>

        <section id="projects" className="mx-auto w-[min(1100px,calc(100%-2.5rem))] py-20">
          <h2 className="display text-center text-[clamp(2.5rem,6vw,4.5rem)]">Projects</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-7 text-neutral-800">
            Each project is from this semester. I take one part of a machine and check it with a measurement. Last year in Introduction to Engineering Design I learned computer-aided design, a dial caliper, and how one bad dimension forces a remodel.
          </p>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Figure src="images/tractor-gears.png" alt="Gear train diagram: V5 motor, 24-tooth driver, 60-tooth driven gear, rear wheels." caption="Figure. As-built gear train from the Team F1 deck." />
            <div>
              <h3 className="display text-4xl">Rough terrain tractor</h3>
              <p className="mt-4 text-[15px] leading-7">I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction, so the tractor has torque for bumps, rocks, and a log. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.</p>
              <p className="mt-4 text-[15px] italic leading-7">Skills: gear ratios, fabrication, testing, teamwork.</p>
              <Button href="#case" color="link-gray" size="sm" className="mt-4" onClick={() => setActive("case")}>
                Read the case study
              </Button>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Figure src="images/winch-results.png" alt="Winch results: light and heavy loads, axle versus 6-inch wheel, with times, power, and energy." caption="Figure. Results slide, October 5, 2026. Team: Ishaan C, Arnav M, Daniel A, Cameron C." />
            <div>
              <h3 className="display text-4xl">Winch retrofit</h3>
              <p className="mt-4 text-[15px] leading-7">I programmed the VEX brain, helped design and build the winch, and tested it. A 6-inch wheel lifted faster than a bare axle: 13% on the light load and 20% on the heavy load, and it drew more power.</p>
              <p className="mt-4 text-[15px] italic leading-7">Skills: testing, data analysis, documentation, teamwork.</p>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Figure src="images/beaker-design.png" alt="Hand placing a foam-faced cam on a six-wedge puzzle plate with small, medium, and large holes." caption="Figure. Peg-in-hole cams on the puzzle plate, December 3, 2026." />
            <div>
              <h3 className="display text-4xl">Beaker challenge</h3>
              <p className="mt-4 text-[15px] leading-7">With Ishaan and Krishna, I worked on a 3D-printed plate that holds 16, 22, and 30 cm beakers under a mixer. Swappable cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall, and it can still be pulled apart on purpose.</p>
              <p className="mt-4 text-[15px] italic leading-7">Skills: computer-aided design, fabrication, testing, decision matrices.</p>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Figure src="images/reverse.png" alt="Notes from a broken machine: about 17 by 17 by 11 inches, 5 pounds, no wheels, and a guess that a motor pushes a syringe." caption="Figure. Visual analysis from our deck." />
            <div>
              <h3 className="display text-4xl">Syringe machine</h3>
              <p className="mt-4 text-[15px] leading-7">With Ishaan, Krishna, and Vansh, I studied a machine that does not move. It is about 17 by 17 by 11 inches and 5 pounds, with no wheels and no brain. Our best read: a motor turns an axle that pushes a syringe so liquid can reach smaller syringes and a gear.</p>
              <p className="mt-4 text-[15px] italic leading-7">Skills: documentation, measurement, teamwork.</p>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Figure src="images/latch.png" alt="Slide titled original designs: pulling a gear pushes an axle out of a C-channel to release a latch." caption="Figure. Original design slide. Team: Ishaan C, Krishnabandu S, Arnav M, Ansh G, Aakarsh T, Tom S." />
            <div>
              <h3 className="display text-4xl">Latch</h3>
              <p className="mt-4 text-[15px] leading-7">I drew the sketches for the final latch. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.</p>
              <p className="mt-4 text-[15px] italic leading-7">Skills: sketches, mechanisms, teamwork.</p>
            </div>
          </div>
        </section>

        <section id="case" className="mx-auto w-[min(1100px,calc(100%-2.5rem))] py-20">
          <h2 className="display text-center text-[clamp(2.5rem,6vw,4.5rem)]">Rough terrain tractor</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-7">
            Team F1, class period 1. Ishaan C, Krishna S, and me. The score is time times average distance from the centerline. Lowest score wins. A run ends at the finish, after 5 seconds with no progress, on a tip-over, or if the tractor leaves the lane. The tractor has to cross speed bumps, a rock garden, and a log, fast and straight.
          </p>

          <div className="mt-14 grid items-start gap-10 md:grid-cols-2">
            <Figure src="images/tractor-role.png" alt="Arnav M gearbox slide: 24-tooth to 60-tooth, 2.5 to 1, and the flat-ground speed check." caption="Figure. My individual slide. The problem I fixed was an axle that needed rubber shaft collars." />
            <div>
              <h3 className="display text-3xl">My role</h3>
              <p className="mt-4 text-[15px] leading-7">I owned the gearbox. Ishaan owned the chassis and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. The frame is perforated C-channel and angle, 33 by 29 by 12 cm, and the tractor weighs 3.2 kg. Rear wheels are 12 cm.</p>
              <p className="mt-4 text-[15px] leading-7">The VEX V5 motor has an 18:1 cartridge. In the flat test the brain read about 60 RPM at the motor. I added one more stage: 24 teeth driving 60 teeth. The ratio is 60 ÷ 24 = 2.5. They mesh directly, so there is no idler, and the axle spins opposite the motor.</p>
              <p className="mt-4 text-[15px] leading-7">That trades speed for torque. Ideal torque at the wheel is about 3.7 N·m if the motor torque is 1.47 N·m and the gears are perfect. They are not perfect. We did not measure gear loss, so 3.7 N·m is a ceiling, not a lab result.</p>
            </div>
          </div>

          <div className="mt-16 grid items-start gap-10 md:grid-cols-2">
            <Figure src="images/tractor-test.png" alt="Test slide comparing wheels-up and ground means for RPM, power, and torque." caption="Figure. Flat-ground test. Power and torque barely moved when the wheels touched the ground." />
            <div>
              <h3 className="display text-3xl">Results</h3>
              <p className="mt-4 text-[15px] leading-7">Wheels-up versus on flat ground, mean of three trials:</p>
              <ul className="mt-4 space-y-2 text-[15px] italic leading-7">
                <li>Motor RPM: 60 up, 61 on the ground</li>
                <li>Power: 9.24 W up, 9.32 W on the ground</li>
                <li>Torque: 1.47 N·m up, 1.46 N·m on the ground</li>
                <li>Ground speed: 15.2 cm/s measured, about 15.3 predicted</li>
              </ul>
              <p className="mt-4 text-[15px] leading-7">Almost nothing changed under that load. The wheels were not slipping much on flat ground. A flat lane is a light load for 3.2 kg. The competition table in our deck was left blank, so I am not inventing a race time.</p>
              <p className="mt-4 text-[15px] leading-7">I would run a ramp or a sled before calling the gearbox done. Ishaan would drive all four wheels. Krishna would zip-tie cables before the first test. Matching 15.2 to 15.3 cm/s only proves the gearing math on an easy surface.</p>
            </div>
          </div>
        </section>

        <section id="resume" className="mx-auto w-[min(1100px,calc(100%-2.5rem))] py-20">
          <h2 className="display text-center text-[clamp(2.5rem,6vw,4.5rem)]">Resume</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-7">Principles of Engineering, Project Lead The Way. Computer-aided design, VEX robotics, measured tests.</p>
          <ul className="mx-auto mt-8 max-w-xl space-y-3 text-[15px] italic leading-7">
            <li>Computer-aided design. Fusion 360 assemblies, sketches, and a dial caliper.</li>
            <li>Fabrication. VEX steel frame, shaft collars, 3D printing in PLA, laser cutting.</li>
            <li>Testing. Timed lifts, brain readings for RPM, power, and torque, and a flat-ground speed check.</li>
            <li>Data analysis. Gear ratio 2.5:1, ideal torque versus measured speed, and winch energy within about ±10%.</li>
            <li>Documentation and teamwork. I write the part I owned, and I name what the test did not prove.</li>
          </ul>
          <div className="mt-8 text-center">
            <Button href={asset("resume.pdf")} color="secondary" size="md">Open resume.pdf</Button>
          </div>
        </section>

        <section id="goals" className="mx-auto w-[min(1100px,calc(100%-2.5rem))] py-20">
          <h2 className="display text-center text-[clamp(2.5rem,6vw,4.5rem)]">Goals</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="display text-3xl">Now</h3>
              <p className="mt-4 text-[15px] leading-7">Fields. Mechanical design, robotics, and test engineering.</p>
              <p className="mt-3 text-[15px] leading-7">Careers. Mechanical designer, robotics technician, or test engineer. I want a job where a prototype has to survive a measurement.</p>
              <p className="mt-3 text-[15px] leading-7">Paths. A mechanical engineering bachelor’s program, or a mechatronics program with more shop time. I have not picked a school.</p>
            </div>
            <div>
              <h3 className="display text-3xl">By May</h3>
              <p className="mt-4 text-[15px] leading-7">Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which one was wrong.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-[min(1100px,calc(100%-2.5rem))] py-12 text-center text-xs leading-6 text-neutral-600">
        <p>How I built this. The page follows the layout of arnavmehta.com. Buttons come from Untitled UI React. An AI assistant wrote the code. The sentences and numbers come from my project decks. I still need to read every sentence and test the page in a private window before I turn it in.</p>
        <p className="mt-2">Portfolio v1 · Principles of Engineering · no phone number and no street address.</p>
      </footer>
    </div>
  );
}

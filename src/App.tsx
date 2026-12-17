import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { asset } from "@/lib/assets";

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="mt-4">
      <img src={asset(src)} alt={alt} className="w-full rounded-xl ring-1 ring-secondary" />
      <figcaption className="mt-2 text-sm text-tertiary">{caption}</figcaption>
    </figure>
  );
}

function ProjectCard({
  tag,
  title,
  image,
  alt,
  children,
  note,
  href,
}: {
  tag: string;
  title: string;
  image: string;
  alt: string;
  children: string;
  note: string;
  href?: string;
}) {
  return (
    <article className="overflow-hidden rounded-xl bg-primary shadow-xs ring-1 ring-secondary">
      <img src={asset(image)} alt={alt} className="w-full" />
      <div className="p-4">
        <Badge color="orange" size="sm">
          {tag}
        </Badge>
        <h3 className="mt-3 text-lg font-semibold text-primary">{title}</h3>
        <p className="mt-2 text-md text-tertiary">{children}</p>
        {href ? (
          <Button href={href} color="link-color" size="sm" className="mt-3">
            Read the case study
          </Button>
        ) : null}
        <p className="mt-2 text-sm text-quaternary">{note}</p>
      </div>
    </article>
  );
}

export function App() {
  return (
    <div className="bg-primary text-primary">
      <header className="sticky top-0 z-10 border-b border-secondary bg-primary">
        <div className="mx-auto flex w-[min(1120px,calc(100%-2rem))] items-center justify-between gap-4 py-3">
          <a href="#top" className="text-sm font-semibold text-primary no-underline">
            AM
          </a>
          <nav className="flex flex-wrap gap-1">
            <Button href="#projects" color="tertiary" size="sm">Projects</Button>
            <Button href="#case" color="tertiary" size="sm">Case study</Button>
            <Button href="#resume" color="tertiary" size="sm">Resume</Button>
            <Button href="#goals" color="tertiary" size="sm">Goals</Button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid w-[min(1120px,calc(100%-2rem))] items-center gap-10 py-16 md:grid-cols-[1.4fr_auto]">
          <div>
            <Badge color="brand" size="sm">Principles of Engineering · Semester 1</Badge>
            <h1 className="mt-4 text-display-sm font-semibold text-primary">Arnav Mehta</h1>
            <p className="mt-4 max-w-2xl text-lg text-tertiary">
              I am a Principles of Engineering student who takes one part of a machine and checks it with a measurement. Last year in Introduction to Engineering Design I learned computer-aided design, a dial caliper, and how one bad dimension forces a remodel.
            </p>
            <p className="mt-3 text-md text-secondary">
              <span className="font-semibold text-primary">Interests.</span> Gear trains, VEX robots, and tests that end in a unit.{" "}
              <span className="font-semibold text-primary">Strength.</span> I will say when a number is only a prediction.
            </p>
            <div className="mt-6">
              <Button href="#case" color="primary" size="lg">Featured case study: the gearbox</Button>
            </div>
          </div>
          <Avatar size="2xl" initials="AM" alt="Initials AM. A photo goes here when I add one." />
        </section>

        <section id="projects" className="border-t border-secondary py-16">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <Badge color="orange" size="sm">Projects · this semester</Badge>
            <h2 className="mt-3 text-display-xs font-semibold">What I built in Principles of Engineering</h2>
            <p className="mt-2 text-md text-tertiary">Each card is one project from this semester. The gearbox is the one I tell in full.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <ProjectCard
                tag="Featured · Team F1"
                title="Rough Terrain Tractor"
                image="images/tractor-gears.png"
                alt="Gear train diagram: V5 motor, 24-tooth driver, 60-tooth driven gear, rear wheels."
                href="#case"
                note="Skills: gear ratios, fabrication, testing, teamwork. Figure. As-built gear train from the Team F1 deck."
              >
                I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction, so the tractor has torque for bumps, rocks, and a log. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.
              </ProjectCard>
              <ProjectCard
                tag="VEX · mechanical efficiency"
                title="Winch retrofit"
                image="images/winch-results.png"
                alt="Winch results: light and heavy loads, axle versus 6-inch wheel, with times, power, and energy."
                note="Skills: testing, data analysis, documentation, teamwork. Figure. Results slide, October 5, 2026. Team: Ishaan C, Arnav M, Daniel A, Cameron C."
              >
                I programmed the VEX brain, helped design and build the winch, and tested it. A 6-inch wheel lifted faster than a bare axle: 13% on the light load and 20% on the heavy load, and it drew more power.
              </ProjectCard>
              <ProjectCard
                tag="Clorox brief · team of three"
                title="Beaker Challenge"
                image="images/beaker-design.png"
                alt="Hand placing a foam-faced cam on a six-wedge puzzle plate with small, medium, and large holes."
                note="Skills: computer-aided design, fabrication, testing, decision matrices. Figure. Peg-in-hole cams on the puzzle plate, December 3, 2026."
              >
                With Ishaan and Krishna, I worked on a 3D-printed plate that holds 16, 22, and 30 cm beakers under a mixer. Swappable cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall, and it can still be pulled apart on purpose.
              </ProjectCard>
              <ProjectCard
                tag="VEX · reverse engineering"
                title="Broken syringe machine"
                image="images/reverse.png"
                alt="Notes from a broken machine: about 17 by 17 by 11 inches, 5 pounds, no wheels, and a guess that a motor pushes a syringe."
                note="Skills: documentation, measurement, teamwork. Figure. Visual analysis from our deck."
              >
                With Ishaan, Krishna, and Vansh, I studied a machine that does not move. It is about 17 by 17 by 11 inches and 5 pounds, with no wheels and no brain. Our best read: a motor turns an axle that pushes a syringe so liquid can reach smaller syringes and a gear.
              </ProjectCard>
              <ProjectCard
                tag="VEX latch"
                title="Latch"
                image="images/latch.png"
                alt="Slide titled original designs: pulling a gear pushes an axle out of a C-channel to release a latch."
                note="Skills: sketches, mechanisms, teamwork. Figure. Original design slide. Team: Ishaan C, Krishnabandu S, Arnav M, Ansh G, Aakarsh T, Tom S."
              >
                I drew the sketches for the final latch. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.
              </ProjectCard>
            </div>
          </div>
        </section>

        <section id="case" className="border-t border-secondary py-16">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <Badge color="brand" size="sm">Featured case study</Badge>
            <h2 className="mt-3 text-display-xs font-semibold">Rough Terrain Tractor gearbox</h2>
            <p className="mt-3 max-w-3xl text-md text-tertiary">Team F1, class period 1. Ishaan C, Krishna S, and me. The score is time times average distance from the centerline. Lowest score wins. A run ends at the finish, after 5 seconds with no progress, on a tip-over, or if the tractor leaves the lane.</p>

            <article className="mt-8 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">1 · Challenge and my role</h3>
              <p className="mt-2 text-md text-tertiary">The tractor has to cross speed bumps, a rock garden, and a log, fast and straight. Our first idea was one motor, rear-wheel drive, on a stiff steel frame, geared down for torque instead of speed.</p>
              <p className="mt-2 text-md text-tertiary">I owned the gearbox. Ishaan owned the chassis and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. The frame is perforated C-channel and angle, 33 by 29 by 12 cm, and the tractor weighs 3.2 kg. Rear wheels are 12 cm.</p>
            </article>

            <article className="mt-4 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">2 · Concepts</h3>
              <p className="mt-2 text-md text-tertiary">The VEX V5 motor has an 18:1 cartridge. In the flat test the brain read about 60 RPM at the motor. I added one more stage: 24 teeth driving 60 teeth. The ratio is 60 ÷ 24 = 2.5. They mesh directly, so there is no idler, and the axle spins opposite the motor.</p>
              <p className="mt-2 text-md text-tertiary">That trades speed for torque. Ideal torque at the wheel is about 3.7 N·m if the motor torque is 1.47 N·m and the gears are perfect. They are not perfect. We did not measure gear loss, so 3.7 N·m is a ceiling, not a lab result. Rear-wheel drive puts the push under most of the weight. The front wheels do not help climb. A wide, low frame is harder to tip and heavier.</p>
              <Figure src="images/tractor-gears.png" alt="Diagram of the 2.5 to 1 gear train and the three design tradeoffs." caption="Figure. Gear train and the tradeoffs we wrote down: rear drive, 2.5:1, and a 3.2 kg frame." />
            </article>

            <article className="mt-4 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">3 · Evidence and results</h3>
              <p className="mt-2 text-md text-tertiary">Wheels-up versus on flat ground, mean of three trials:</p>
              <table className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-secondary text-tertiary">
                    <th className="py-2 font-medium"></th>
                    <th className="py-2 font-medium">Wheels up</th>
                    <th className="py-2 font-medium">On the ground</th>
                  </tr>
                </thead>
                <tbody className="text-secondary">
                  <tr className="border-b border-secondary"><td className="py-2">Motor RPM</td><td>60</td><td>61</td></tr>
                  <tr className="border-b border-secondary"><td className="py-2">Power</td><td>9.24 W</td><td>9.32 W</td></tr>
                  <tr className="border-b border-secondary"><td className="py-2">Torque</td><td>1.47 N·m</td><td>1.46 N·m</td></tr>
                </tbody>
              </table>
              <p className="mt-4 text-md text-tertiary">Almost nothing changed under that load. Ground speed, 15.2 cm/s, was within 3% of the speed predicted from the 2.5:1 gearing, so the wheels were not slipping much on flat ground. A flat lane is a light load for 3.2 kg. The competition table in our deck was left blank, so I am not inventing a race time.</p>
              <svg className="mt-4 w-full rounded-xl bg-secondary ring-1 ring-secondary" viewBox="0 0 640 260" role="img" aria-label="Two charts. Left: motor torque 1.47 newton-meters and ideal wheel torque 3.7. Right: predicted speed 15.3 centimeters per second and measured 15.2.">
                <text x="24" y="28" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="14" fill="#181d27">Torque, newton-meters</text>
                <text x="360" y="28" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="14" fill="#181d27">Speed, centimeters per second</text>
                <line x1="24" y1="200" x2="300" y2="200" stroke="#e9eaeb" />
                <line x1="340" y1="200" x2="616" y2="200" stroke="#e9eaeb" />
                <rect x="70" y="146" width="48" height="54" fill="#181d27" />
                <rect x="170" y="38" width="48" height="162" fill="#ea580c" />
                <text x="94" y="222" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="12" fill="#535862">1.47 measured</text>
                <text x="194" y="222" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="12" fill="#535862">3.7 ideal</text>
                <rect x="400" y="42" width="48" height="158" fill="#181d27" />
                <rect x="510" y="44" width="48" height="156" fill="#ea580c" />
                <text x="424" y="222" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="12" fill="#535862">15.3 predicted</text>
                <text x="534" y="222" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="12" fill="#535862">15.2 measured</text>
              </svg>
              <p className="mt-2 text-sm text-tertiary">Figure. Left scale is torque. Orange is ideal wheel torque at 100% gear efficiency, which we did not measure. Right scale is speed. The two speeds match. The scales are separate on purpose.</p>
              <Figure src="images/tractor-test.png" alt="Test slide comparing wheels-up and ground means for RPM, power, and torque." caption="Figure. Flat-ground test from the team deck. Power and torque barely moved when the wheels touched the ground." />
              <Figure src="images/tractor-role.png" alt="Arnav M gearbox slide: 24-tooth to 60-tooth, 2.5 to 1, and the flat-ground speed check." caption="Figure. My individual slide. The problem I fixed was an axle that needed rubber shaft collars." />
            </article>

            <article className="mt-4 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">4 · Skills I built</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-md text-tertiary">
                <li>One-stage gear ratio, direction of rotation, and the torque-speed tradeoff</li>
                <li>VEX V5 hardware: C-channel frame, shaft collars, 12 cm traction wheels</li>
                <li>Reading RPM, power, and torque from the brain instead of adding extra sensors</li>
                <li>Zip-tied cables after loose wires killed runs, and a bumper plus an ultrasonic sensor to slow down near obstacles</li>
              </ul>
            </article>

            <article className="mt-4 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">5 · Impact and next time</h3>
              <p className="mt-2 text-md text-tertiary">I would run a ramp or a sled before calling the gearbox done. Flat ground did not show whether 2.5:1 is enough torque. Ishaan’s note matches that: drive all four wheels, because the front wheels do not help on the bumps, rocks, and log. Krishna would zip-tie cables before the first test.</p>
              <p className="mt-2 text-md text-tertiary">The project changed how I look at a “it works” claim. Matching 15.2 to 15.3 cm/s only proves the gearing math on an easy surface. Engineering is the harder test I have not run yet.</p>
            </article>
          </div>
        </section>

        <section id="resume" className="border-t border-secondary py-16">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <Badge color="brand" size="sm">Resume</Badge>
            <h2 className="mt-3 text-display-xs font-semibold">Readable here, printable as a PDF</h2>
            <article className="mt-6 rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
              <h3 className="text-lg font-semibold">Arnav Mehta</h3>
              <p className="mt-2 text-md text-tertiary">Principles of Engineering, Project Lead The Way. Computer-aided design, VEX robotics, measured tests.</p>
              <p className="mt-3 text-md text-tertiary"><span className="font-semibold text-primary">Computer-aided design.</span> Fusion 360 assemblies, sketches, and a dial caliper.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Fabrication.</span> VEX steel frame, shaft collars, 3D printing in PLA, laser cutting.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Testing.</span> Timed lifts, brain readings for RPM, power, and torque, and a flat-ground speed check.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Data analysis.</span> Gear ratio 2.5:1, ideal torque versus measured speed, and winch energy within about ±10%.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Documentation and teamwork.</span> I write the part I owned, and I name what the test did not prove.</p>
              <p className="mt-3 text-md text-tertiary"><span className="font-semibold text-primary">Rough Terrain Tractor.</span> Gearbox, 24 to 60 teeth, 2.5:1. Ground speed 15.2 cm/s versus about 15.3 predicted.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Winch.</span> Programmer, designer, tester. Wheel versus axle: light load 3.42 s versus 3.94 s; heavy load 4.12 s versus 5.18 s.</p>
              <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Beaker Challenge.</span> Team design for three beaker sizes. Cams at 132.5, 180, and 260 mm. Material cost about $4.25.</p>
              <div className="mt-5">
                <Button href={asset("resume.pdf")} color="secondary" size="md">Open resume.pdf</Button>
              </div>
            </article>
          </div>
        </section>

        <section id="goals" className="border-t border-secondary py-16">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <Badge color="brand" size="sm">Goals</Badge>
            <h2 className="mt-3 text-display-xs font-semibold">Fields, careers, and one addition by May</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
                <h3 className="text-lg font-semibold">Now</h3>
                <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Fields.</span> Mechanical design, robotics, and test engineering.</p>
                <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Careers.</span> Mechanical designer, robotics technician, or test engineer. I want a job where a prototype has to survive a measurement.</p>
                <p className="mt-2 text-md text-tertiary"><span className="font-semibold text-primary">Paths.</span> A mechanical engineering bachelor’s program, or a mechatronics program with more shop time. I have not picked a school.</p>
              </article>
              <article className="rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
                <h3 className="text-lg font-semibold">Add by May</h3>
                <p className="mt-2 text-md text-tertiary">Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which one was wrong.</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-secondary py-10">
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))] text-sm text-tertiary">
          <p><span className="font-semibold text-secondary">How I built this.</span> Buttons, badges, and the avatar come from Untitled UI React. An AI assistant wrote the page. The sentences and numbers come from my project decks. I still need to read every sentence, swap in a real photo, and test the page in a private window before I turn it in.</p>
          <p className="mt-2">Portfolio v1 · Principles of Engineering · no phone number and no street address.</p>
        </div>
      </footer>
    </div>
  );
}

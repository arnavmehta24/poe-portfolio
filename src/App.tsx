import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { asset } from "@/lib/assets";

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="mt-4">
      <img src={asset(src)} alt={alt} className="w-full border border-line" />
      <figcaption className="mt-2 font-sans text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function App() {
  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex w-[min(980px,calc(100%-2rem))] flex-wrap items-center justify-between gap-3 py-3">
          <a href="#top" className="font-sans text-sm font-semibold tracking-widest text-ink no-underline">
            AM
          </a>
          <nav className="flex flex-wrap gap-4 font-sans text-sm text-muted">
            <a href="#projects" className="text-muted no-underline hover:text-ink">Projects</a>
            <a href="#case" className="text-muted no-underline hover:text-ink">Case study</a>
            <a href="#resume" className="text-muted no-underline hover:text-ink">Resume</a>
            <a href="#goals" className="text-muted no-underline hover:text-ink">Goals</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid w-[min(980px,calc(100%-2rem))] items-end gap-8 py-12 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            <Badge>Principles of Engineering · Semester 1</Badge>
            <h1 className="mt-3 mb-3 text-5xl leading-none">Arnav Mehta</h1>
            <p className="max-w-xl text-lg">
              I am a Principles of Engineering student who takes one part of a machine and checks it with a measurement. Last year in Introduction to Engineering Design I learned computer-aided design, a dial caliper, and how one bad dimension forces a remodel.
            </p>
            <p>
              <strong>Interests.</strong> Gear trains, VEX robots, and tests that end in a unit. <strong>Strength.</strong> I will say when a number is only a prediction.
            </p>
            <Button asChild>
              <a href="#case" className="no-underline">Featured case study: the gearbox</a>
            </Button>
          </div>
          <div
            className="grid min-h-44 place-items-center bg-ink text-4xl tracking-widest text-paper"
            role="img"
            aria-label="Initials AM. A photo goes here when I add one."
          >
            <div className="text-center">
              AM
              <small className="mt-2 block font-sans text-xs tracking-wide opacity-80">
                Photo coming.
                <br />
                No phone or address on this site.
              </small>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-line py-14">
          <div className="mx-auto w-[min(980px,calc(100%-2rem))]">
            <Badge>Projects · this semester</Badge>
            <h2 className="mt-2 mb-2 text-3xl">What I built in Principles of Engineering</h2>
            <p>Each card is one project from this semester. The gearbox is the one I tell in full.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Card>
                <img src={asset("images/tractor-gears.png")} alt="Gear train diagram: V5 motor, 24-tooth driver, 60-tooth driven gear, rear wheels." className="w-full" />
                <CardContent>
                  <Badge>Featured · Team F1</Badge>
                  <h3 className="mt-2 text-xl">Rough Terrain Tractor</h3>
                  <p>I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction, so the tractor has torque for bumps, rocks, and a log. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.</p>
                  <p className="font-sans text-sm text-muted">Skills: gear ratios, fabrication, testing, teamwork.</p>
                  <Button variant="link" asChild className="px-0">
                    <a href="#case">Read the case study</a>
                  </Button>
                  <p className="font-sans text-sm text-muted">Figure. As-built gear train from the Team F1 deck.</p>
                </CardContent>
              </Card>
              <Card>
                <img src={asset("images/winch-results.png")} alt="Winch results: light and heavy loads, axle versus 6-inch wheel, with times, power, and energy." className="w-full" />
                <CardContent>
                  <Badge>VEX · mechanical efficiency</Badge>
                  <h3 className="mt-2 text-xl">Winch retrofit</h3>
                  <p>I programmed the VEX brain, helped design and build the winch, and tested it. A 6-inch wheel lifted faster than a bare axle: 13% on the light load and 20% on the heavy load, and it drew more power.</p>
                  <p className="font-sans text-sm text-muted">Skills: testing, data analysis, documentation, teamwork. Figure. Results slide, October 5, 2026. Team: Ishaan C, Arnav M, Daniel A, Cameron C.</p>
                </CardContent>
              </Card>
              <Card>
                <img src={asset("images/beaker-design.png")} alt="Hand placing a foam-faced cam on a six-wedge puzzle plate with small, medium, and large holes." className="w-full" />
                <CardContent>
                  <Badge>Clorox brief · team of three</Badge>
                  <h3 className="mt-2 text-xl">Beaker Challenge</h3>
                  <p>With Ishaan and Krishna, I worked on a 3D-printed plate that holds 16, 22, and 30 cm beakers under a mixer. Swappable cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall, and it can still be pulled apart on purpose.</p>
                  <p className="font-sans text-sm text-muted">Skills: computer-aided design, fabrication, testing, decision matrices. Figure. Peg-in-hole cams on the puzzle plate, December 3, 2026.</p>
                </CardContent>
              </Card>
              <Card>
                <img src={asset("images/reverse.png")} alt="Notes from a broken machine: about 17 by 17 by 11 inches, 5 pounds, no wheels, and a guess that a motor pushes a syringe." className="w-full" />
                <CardContent>
                  <Badge>VEX · reverse engineering</Badge>
                  <h3 className="mt-2 text-xl">Broken syringe machine</h3>
                  <p>With Ishaan, Krishna, and Vansh, I studied a machine that does not move. It is about 17 by 17 by 11 inches and 5 pounds, with no wheels and no brain. Our best read: a motor turns an axle that pushes a syringe so liquid can reach smaller syringes and a gear.</p>
                  <p className="font-sans text-sm text-muted">Skills: documentation, measurement, teamwork. Figure. Visual analysis from our deck.</p>
                </CardContent>
              </Card>
              <Card>
                <img src={asset("images/latch.png")} alt="Slide titled original designs: pulling a gear pushes an axle out of a C-channel to release a latch." className="w-full" />
                <CardContent>
                  <Badge>VEX latch</Badge>
                  <h3 className="mt-2 text-xl">Latch</h3>
                  <p>I drew the sketches for the final latch. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.</p>
                  <p className="font-sans text-sm text-muted">Skills: sketches, mechanisms, teamwork. Figure. Original design slide. Team: Ishaan C, Krishnabandu S, Arnav M, Ansh G, Aakarsh T, Tom S.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="case" className="border-t border-line py-14">
          <div className="mx-auto w-[min(980px,calc(100%-2rem))]">
            <Badge>Featured case study</Badge>
            <h2 className="mt-2 text-3xl">Rough Terrain Tractor gearbox</h2>
            <p>Team F1, class period 1. Ishaan C, Krishna S, and me. The score is time times average distance from the centerline. Lowest score wins. A run ends at the finish, after 5 seconds with no progress, on a tip-over, or if the tractor leaves the lane.</p>

            <Card className="mt-6">
              <CardContent>
                <h3 className="text-xl">1 · Challenge and my role</h3>
                <p>The tractor has to cross speed bumps, a rock garden, and a log, fast and straight. Our first idea was one motor, rear-wheel drive, on a stiff steel frame, geared down for torque instead of speed.</p>
                <p>I owned the gearbox. Ishaan owned the chassis and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. The frame is perforated C-channel and angle, 33 by 29 by 12 cm, and the tractor weighs 3.2 kg. Rear wheels are 12 cm.</p>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent>
                <h3 className="text-xl">2 · Concepts</h3>
                <p>The VEX V5 motor has an 18:1 cartridge. In the flat test the brain read about 60 RPM at the motor. I added one more stage: 24 teeth driving 60 teeth. The ratio is 60 ÷ 24 = 2.5. They mesh directly, so there is no idler, and the axle spins opposite the motor.</p>
                <p>That trades speed for torque. Ideal torque at the wheel is about 3.7 N·m if the motor torque is 1.47 N·m and the gears are perfect. They are not perfect. We did not measure gear loss, so 3.7 N·m is a ceiling, not a lab result. Rear-wheel drive puts the push under most of the weight. The front wheels do not help climb. A wide, low frame is harder to tip and heavier.</p>
                <Figure src="images/tractor-gears.png" alt="Diagram of the 2.5 to 1 gear train and the three design tradeoffs." caption="Figure. Gear train and the tradeoffs we wrote down: rear drive, 2.5:1, and a 3.2 kg frame." />
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent>
                <h3 className="text-xl">3 · Evidence and results</h3>
                <p>Wheels-up versus on flat ground, mean of three trials:</p>
                <table className="mt-3 w-full border-collapse font-sans text-sm">
                  <thead>
                    <tr className="border-b border-line text-left">
                      <th className="py-2"></th>
                      <th className="py-2">Wheels up</th>
                      <th className="py-2">On the ground</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line"><td className="py-2">Motor RPM</td><td>60</td><td>61</td></tr>
                    <tr className="border-b border-line"><td className="py-2">Power</td><td>9.24 W</td><td>9.32 W</td></tr>
                    <tr className="border-b border-line"><td className="py-2">Torque</td><td>1.47 N·m</td><td>1.46 N·m</td></tr>
                  </tbody>
                </table>
                <p>Almost nothing changed under that load. Ground speed, 15.2 cm/s, was within 3% of the speed predicted from the 2.5:1 gearing, so the wheels were not slipping much on flat ground. A flat lane is a light load for 3.2 kg. The competition table in our deck was left blank, so I am not inventing a race time.</p>
                <svg className="mt-4 w-full border border-line bg-card" viewBox="0 0 640 260" role="img" aria-label="Two charts. Left: motor torque 1.47 newton-meters and ideal wheel torque 3.7. Right: predicted speed 15.3 centimeters per second and measured 15.2.">
                  <rect width="640" height="260" fill="#FBF8F2" />
                  <text x="24" y="28" fontFamily="ui-sans-serif, system-ui" fontSize="14" fill="#1A1814">Torque, newton-meters</text>
                  <text x="360" y="28" fontFamily="ui-sans-serif, system-ui" fontSize="14" fill="#1A1814">Speed, centimeters per second</text>
                  <line x1="24" y1="200" x2="300" y2="200" stroke="#D9D1C3" />
                  <line x1="340" y1="200" x2="616" y2="200" stroke="#D9D1C3" />
                  <rect x="70" y="146" width="48" height="54" fill="#1A1814" />
                  <rect x="170" y="38" width="48" height="162" fill="#9C3D1A" />
                  <text x="94" y="222" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="12" fill="#5E574C">1.47 measured</text>
                  <text x="194" y="222" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="12" fill="#5E574C">3.7 ideal</text>
                  <rect x="400" y="42" width="48" height="158" fill="#1A1814" />
                  <rect x="510" y="44" width="48" height="156" fill="#9C3D1A" />
                  <text x="424" y="222" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="12" fill="#5E574C">15.3 predicted</text>
                  <text x="534" y="222" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="12" fill="#5E574C">15.2 measured</text>
                </svg>
                <p className="font-sans text-sm text-muted">Figure. Left scale is torque. Copper is ideal wheel torque at 100% gear efficiency, which we did not measure. Right scale is speed. The two speeds match. The scales are separate on purpose.</p>
                <Figure src="images/tractor-test.png" alt="Test slide comparing wheels-up and ground means for RPM, power, and torque." caption="Figure. Flat-ground test from the team deck. Power and torque barely moved when the wheels touched the ground." />
                <Figure src="images/tractor-role.png" alt="Arnav M gearbox slide: 24-tooth to 60-tooth, 2.5 to 1, and the flat-ground speed check." caption="Figure. My individual slide. The problem I fixed was an axle that needed rubber shaft collars." />
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent>
                <h3 className="text-xl">4 · Skills I built</h3>
                <ul>
                  <li>One-stage gear ratio, direction of rotation, and the torque-speed tradeoff</li>
                  <li>VEX V5 hardware: C-channel frame, shaft collars, 12 cm traction wheels</li>
                  <li>Reading RPM, power, and torque from the brain instead of adding extra sensors</li>
                  <li>Zip-tied cables after loose wires killed runs, and a bumper plus an ultrasonic sensor to slow down near obstacles</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent>
                <h3 className="text-xl">5 · Impact and next time</h3>
                <p>I would run a ramp or a sled before calling the gearbox done. Flat ground did not show whether 2.5:1 is enough torque. Ishaan’s note matches that: drive all four wheels, because the front wheels do not help on the bumps, rocks, and log. Krishna would zip-tie cables before the first test.</p>
                <p>The project changed how I look at a “it works” claim. Matching 15.2 to 15.3 cm/s only proves the gearing math on an easy surface. Engineering is the harder test I have not run yet.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="resume" className="border-t border-line py-14">
          <div className="mx-auto w-[min(980px,calc(100%-2rem))]">
            <Badge>Resume</Badge>
            <h2 className="mt-2 text-3xl">Readable here, printable as a PDF</h2>
            <Card className="mt-4">
              <CardContent>
                <h3 className="text-xl">Arnav Mehta</h3>
                <p>Principles of Engineering, Project Lead The Way. Computer-aided design, VEX robotics, measured tests.</p>
                <p><strong>Computer-aided design.</strong> Fusion 360 assemblies, sketches, and a dial caliper.</p>
                <p><strong>Fabrication.</strong> VEX steel frame, shaft collars, 3D printing in PLA, laser cutting.</p>
                <p><strong>Testing.</strong> Timed lifts, brain readings for RPM, power, and torque, and a flat-ground speed check.</p>
                <p><strong>Data analysis.</strong> Gear ratio 2.5:1, ideal torque versus measured speed, and winch energy within about ±10%.</p>
                <p><strong>Documentation and teamwork.</strong> I write the part I owned, and I name what the test did not prove.</p>
                <p><strong>Rough Terrain Tractor.</strong> Gearbox, 24 to 60 teeth, 2.5:1. Ground speed 15.2 cm/s versus about 15.3 predicted.</p>
                <p><strong>Winch.</strong> Programmer, designer, tester. Wheel versus axle: light load 3.42 s versus 3.94 s; heavy load 4.12 s versus 5.18 s.</p>
                <p><strong>Beaker Challenge.</strong> Team design for three beaker sizes. Cams at 132.5, 180, and 260 mm. Material cost about $4.25.</p>
                <Button asChild>
                  <a href={asset("resume.pdf")} className="no-underline">Open resume.pdf</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="goals" className="border-t border-line py-14">
          <div className="mx-auto w-[min(980px,calc(100%-2rem))]">
            <Badge>Goals</Badge>
            <h2 className="mt-2 text-3xl">Fields, careers, and one addition by May</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Card>
                <CardContent>
                  <h3 className="text-xl">Now</h3>
                  <p><strong>Fields.</strong> Mechanical design, robotics, and test engineering.</p>
                  <p><strong>Careers.</strong> Mechanical designer, robotics technician, or test engineer. I want a job where a prototype has to survive a measurement.</p>
                  <p><strong>Paths.</strong> A mechanical engineering bachelor’s program, or a mechatronics program with more shop time. I have not picked a school.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent>
                  <h3 className="text-xl">Add by May</h3>
                  <p>Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which one was wrong.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 font-sans text-sm text-muted">
        <div className="mx-auto w-[min(980px,calc(100%-2rem))]">
          <p><strong>How I built this.</strong> The layout uses the Instrument palette and shadcn/ui components from the studio-design agent. An AI assistant wrote the code. The sentences and numbers come from my project decks. I still need to read every sentence, swap in a real photo, and test the page in a private window before I turn it in.</p>
          <p>Portfolio v1 · Principles of Engineering · no phone number and no street address.</p>
        </div>
      </footer>
    </div>
  );
}

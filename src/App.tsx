import { AmHero } from "@/am/AmHero";
import { AmMarqueeBand } from "@/am/AmMarqueeBand";
import { AmProfileSection } from "@/am/AmProfileSection";
import { GearScene } from "@/components/fx/GearScene";
import { ProjectShelf, type ShelfProject } from "@/components/ProjectShelf";
import { Button } from "@/components/base/buttons/button";
import { asset } from "@/lib/assets";

const projects: ShelfProject[] = [
  {
    title: "Rough terrain tractor",
    src: "images/tractor-gears.png",
    alt: "Gear train diagram: V5 motor, 24-tooth driver, 60-tooth driven gear, rear wheels.",
    caption: "Figure. As-built gear train, Team F1.",
    body: "I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.",
    skills: "Skills: gear ratios, fabrication, testing, teamwork.",
    href: "#case",
  },
  {
    title: "Winch retrofit",
    src: "images/winch-results.png",
    alt: "Winch results for light and heavy loads, axle versus 6-inch wheel.",
    caption: "Figure. Results, October 5, 2026.",
    body: "I programmed the VEX brain, helped build the winch, and tested it. A 6-inch wheel was 13% faster on the light load and 20% faster on the heavy load, and it drew more power.",
    skills: "Skills: testing, data analysis, documentation, teamwork.",
  },
  {
    title: "Beaker challenge",
    src: "images/beaker-design.png",
    alt: "Hand placing a foam-faced cam on a six-wedge puzzle plate.",
    caption: "Figure. Peg-in-hole cams, December 3, 2026.",
    body: "With Ishaan and Krishna, I worked on a 3D-printed plate for 16, 22, and 30 cm beakers. Cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall and can still be pulled apart on purpose.",
    skills: "Skills: computer-aided design, fabrication, testing, decision matrices.",
  },
  {
    title: "Syringe machine",
    src: "images/reverse.png",
    alt: "Visual analysis of a broken machine: 17 by 17 by 11 inches, 5 pounds, no wheels.",
    caption: "Figure. Visual analysis.",
    body: "With Ishaan, Krishna, and Vansh, I studied a machine that does not move. About 17 by 17 by 11 inches and 5 pounds. My best read: a motor turns an axle that pushes a syringe.",
    skills: "Skills: documentation, measurement, teamwork.",
  },
  {
    title: "Latch",
    src: "images/latch.png",
    alt: "Latch design: pulling a gear pushes an axle out of a C-channel.",
    caption: "Figure. Original design. Ishaan C, Krishnabandu S, Arnav M, Ansh G, Aakarsh T, Tom S.",
    body: "I drew the sketches. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.",
    skills: "Skills: sketches, mechanisms, teamwork.",
  },
];

export function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex w-[min(1100px,calc(100%-2rem))] flex-col gap-3 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="font-semibold tracking-[0.2em] text-[#ce1241] no-underline">AM</a>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-zinc-300">
            <a className="no-underline hover:text-white" href="#top">Home</a>
            <a className="no-underline hover:text-white" href="#projects">Projects</a>
            <a className="no-underline hover:text-white" href="#case">Case study</a>
            <a className="no-underline hover:text-white" href="#resume">Resume</a>
            <a className="no-underline hover:text-white" href="#goals">Goals</a>
          </nav>
        </div>
      </header>

      <main>
        <AmHero />
        <AmProfileSection />

        <section id="projects" className="overflow-x-clip border-t border-white/10 bg-white pb-8 pt-12 text-black">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] pb-5 text-center">
            <h2 className="text-4xl font-semibold tracking-tight">Projects</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-zinc-600">This semester. The gearbox is the one I tell in full.</p>
          </div>
          <ProjectShelf projects={projects} />
        </section>

        <section id="case" className="border-t border-white/10">
          <div className="mx-auto grid w-[min(1100px,calc(100%-2rem))] gap-10 py-20 md:grid-cols-[0.9fr_1.1fr]">
            <div className="md:sticky md:top-24 md:self-start">
              <p className="text-xs tracking-[0.2em] text-[#ce1241]">FEATURED</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight">Rough terrain tractor</h2>
              <p className="mt-4 text-sm leading-6 text-zinc-400">Team F1. Ishaan C, Krishna S, and me. Score is time times average distance from the centerline. Lowest score wins.</p>
              <img className="mt-6 w-full rounded-xl" src={asset("images/tractor-test.png")} alt="Flat-ground test of motor RPM, power, and torque." />
              <p className="mt-2 text-xs text-zinc-500">Figure. Flat-ground test. Power and torque barely moved when the wheels touched the ground.</p>
            </div>
            <div className="space-y-8 text-sm leading-7 text-zinc-300">
              <div>
                <h3 className="text-lg font-semibold text-white">Challenge and my role</h3>
                <p className="mt-2">The tractor has to cross speed bumps, a rock garden, and a log, fast and straight. I owned the gearbox. Ishaan owned the chassis and wheels. Krishna owned the brain, battery, bumper, and ultrasonic sensor. The frame is 33 by 29 by 12 cm and the tractor weighs 3.2 kg. Rear wheels are 12 cm.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Concepts</h3>
                <p className="mt-2">The VEX V5 motor has an 18:1 cartridge. In the flat test the brain read about 60 RPM at the motor. I added one stage: 24 teeth driving 60 teeth, so the ratio is 2.5. They mesh directly, so the axle spins opposite the motor. Ideal wheel torque is about 3.7 N·m if the motor torque is 1.47 N·m and the gears are perfect. I did not measure gear loss, so 3.7 N·m is a ceiling.</p>
                <div className="mt-4 h-56 rounded-xl border border-white/10 bg-black/40">
                  <GearScene />
                </div>
                <p className="mt-2 text-xs text-zinc-500">A 3D gear for the 2.5:1 stage. It is a model, not a photo of the robot.</p>
                <img className="mt-4 w-full rounded-xl" src={asset("images/tractor-gears.png")} alt="Diagram of the 2.5 to 1 gear train." />
                <p className="mt-2 text-xs text-zinc-500">Figure. Rear drive, 2.5:1, and a 3.2 kg frame.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Evidence</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Motor RPM: 60 wheels up, 61 on the ground</li>
                  <li>Power: 9.24 W up, 9.32 W on the ground</li>
                  <li>Torque: 1.47 N·m up, 1.46 N·m on the ground</li>
                  <li>Speed: 15.2 cm/s measured, about 15.3 predicted</li>
                </ul>
                <p className="mt-3">A flat lane is a light load. The competition table was blank, so there is no race time here. Next time I would run a ramp or a sled. Ishaan would drive all four wheels. Krishna would zip-tie the cables before the first test.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="border-t border-white/10">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] py-20">
            <h2 className="text-4xl font-semibold tracking-tight">Resume</h2>
            <p className="mt-3 text-sm text-zinc-400">Principles of Engineering, Project Lead The Way.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Computer-aided design", "Fusion 360 assemblies, sketches, and a dial caliper."],
                ["Fabrication", "VEX steel frame, shaft collars, PLA printing, laser cutting."],
                ["Testing", "Timed lifts, brain RPM, power, torque, and a speed check."],
                ["Data analysis", "2.5:1 gears. Winch energy stayed within about ±10%."],
                ["Documentation", "I write the part I owned and what the test did not prove."],
                ["Teamwork", "Gearbox on Team F1. Winch code and tests. Beaker holder."],
              ].map(([title, body]) => (
                <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{body}</p>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <Button href={asset("resume.pdf")} color="primary" size="md">Open resume.pdf</Button>
            </div>
          </div>
        </section>

        <section id="goals" className="relative overflow-hidden border-t border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(206,18,65,0.28),transparent_55%)]" />
          <div className="relative mx-auto grid w-[min(1100px,calc(100%-2rem))] gap-10 py-20 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight">Goals</h2>
              <p className="mt-4 text-sm leading-6 text-zinc-300">Fields. Mechanical design, robotics, and test engineering. Careers. Mechanical designer, robotics technician, or test engineer. Paths. A mechanical engineering bachelor’s program, or a mechatronics program with more shop time. I have not picked a school.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">By May</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">Build the magnetic unloading rail far enough to run the coast test: 20 runs with magnets and 20 without, tape on the centerline, coil current actually off. Put the measured distance next to the 1.4 m prediction, and say which one was wrong.</p>
            </div>
          </div>
        </section>
        <AmMarqueeBand />
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs leading-5 text-zinc-500">
        <p>
          How I built this. The scroll hero, dot field, text glitch, staggered grid, marquee, and glass cube come from the animation code on arnavmehta.org (
          <a className="text-zinc-400" href="https://github.com/arnavmehta24/AM">github.com/arnavmehta24/AM</a>
          ). The crimson mark follows arnavmehta.com. The project shelf slides on its own, the same move as the entertainment shelf on apple.com. An AI assistant wired the files together. The numbers come from my project decks.
        </p>
        <p className="mt-2">Portfolio v1 · no phone number and no street address.</p>
      </footer>
    </div>
  );
}

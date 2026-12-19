import { AmHero } from "@/am/AmHero";
import { CaseStudy } from "@/components/fx/CaseStudy";
import { GoalsChecklist } from "@/components/fx/GoalsChecklist";
import { LazySection } from "@/components/fx/LazySection";
import { ProjectScroll } from "@/components/fx/ProjectScroll";
import { MayCalendar } from "@/components/fx/MayCalendar";
import { TiltCard } from "@/components/fx/TiltCard";
import { Button } from "@/components/base/buttons/button";
import { asset } from "@/lib/assets";

function Photo({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <img src={asset(src)} alt={alt} className="w-full" loading="lazy" decoding="async" />
      <figcaption className="px-4 py-3 text-xs text-zinc-400">{caption}</figcaption>
    </figure>
  );
}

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

        <LazySection id="projects" className="w-full bg-black text-white" minHeight="80vh">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] border-t border-white/10 py-20">
          <h2 className="text-4xl font-semibold tracking-tight">Projects</h2>
          <div className="mt-10">
          <ProjectScroll>
            <div className="projects-card">
            <TiltCard>
              <Photo src="images/tractor-gears.png" alt="Gear train diagram: V5 motor, 24-tooth driver, 60-tooth driven gear, rear wheels." caption="Figure. As-built gear train, Team F1." />
              <div className="px-4 pb-5">
                <h3 className="text-xl font-semibold">Rough terrain tractor</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.</p>
                <p className="mt-2 text-xs text-zinc-500">Skills: gear ratios, fabrication, testing, teamwork.</p>
                <Button href="#case" color="link-color" size="sm" className="mt-3">Read the case study</Button>
              </div>
            </TiltCard>
            </div>
            <div className="projects-card">
            <TiltCard>
              <Photo src="images/winch-results.png" alt="Winch results for light and heavy loads, axle versus 6-inch wheel." caption="Figure. Results, October 5, 2026." />
              <div className="px-4 pb-5">
                <h3 className="text-xl font-semibold">Winch retrofit</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">I programmed the VEX brain, helped build the winch, and tested it. A 6-inch wheel was 13% faster on the light load and 20% faster on the heavy load, and it drew more power.</p>
                <p className="mt-2 text-xs text-zinc-500">Skills: testing, data analysis, documentation, teamwork.</p>
              </div>
            </TiltCard>
            </div>
            <div className="projects-card">
            <TiltCard>
              <Photo src="images/beaker-design.png" alt="Hand placing a foam-faced cam on a six-wedge puzzle plate." caption="Figure. Peg-in-hole cams, December 3, 2026." />
              <div className="px-4 pb-5">
                <h3 className="text-xl font-semibold">Beaker challenge</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">With Ishaan and Krishna, I worked on a 3D-printed plate for 16, 22, and 30 cm beakers. Cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall and can still be pulled apart on purpose.</p>
                <p className="mt-2 text-xs text-zinc-500">Skills: computer-aided design, fabrication, testing, decision matrices.</p>
              </div>
            </TiltCard>
            </div>
            <div className="projects-card">
            <TiltCard>
              <Photo src="images/reverse.png" alt="Visual analysis of a broken machine: 17 by 17 by 11 inches, 5 pounds, no wheels." caption="Figure. Visual analysis." />
              <div className="px-4 pb-5">
                <h3 className="text-xl font-semibold">Syringe machine</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">With Ishaan, Krishna, and Vansh, I studied a machine that does not move. About 17 by 17 by 11 inches and 5 pounds. My best read: a motor turns an axle that pushes a syringe.</p>
                <p className="mt-2 text-xs text-zinc-500">Skills: documentation, measurement, teamwork.</p>
              </div>
            </TiltCard>
            </div>
            <div className="projects-card">
            <TiltCard>
              <Photo src="images/latch.png" alt="Latch design: pulling a gear pushes an axle out of a C-channel." caption="Figure. Original design. Ishaan C, Krishnabandu S, Arnav M, Ansh G, Aakarsh T, Tom S." />
              <div className="px-4 pb-5">
                <h3 className="text-xl font-semibold">Latch</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">I drew the sketches. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.</p>
                <p className="mt-2 text-xs text-zinc-500">Skills: sketches, mechanisms, teamwork.</p>
              </div>
            </TiltCard>
            </div>
          </ProjectScroll>
          </div>
          </div>
        </LazySection>

        <LazySection id="case" className="border-t border-white/10" minHeight="280vh">
          <CaseStudy />
        </LazySection>

        <LazySection id="resume" className="border-t border-white/10" minHeight="70vh">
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
        </LazySection>

        <LazySection id="goals" className="border-t border-white/10" minHeight="80vh">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] py-20">
            <h2 className="text-4xl font-semibold tracking-tight">Goals</h2>
            <GoalsChecklist />
            <MayCalendar />
          </div>
        </LazySection>
      </main>
    </div>
  );
}

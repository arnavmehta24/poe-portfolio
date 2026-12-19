import { AmHero } from "@/am/AmHero";
import { CaseStudy } from "@/components/fx/CaseStudy";
import { GoalsChecklist } from "@/components/fx/GoalsChecklist";
import { LazySection } from "@/components/fx/LazySection";
import { ProjectScroll } from "@/components/fx/ProjectScroll";
import { MayCalendar } from "@/components/fx/MayCalendar";
import { RailProject } from "@/components/fx/RailProject";
import { ResumeSection } from "@/components/fx/ResumeSection";
import { TiltCard } from "@/components/fx/TiltCard";
import { SiteNav } from "@/components/SiteNav";
import { Button } from "@/components/base/buttons/button";
import { asset } from "@/lib/assets";

function Photo({ src, alt }: { src: string; alt: string }) {
  return <img src={asset(src)} alt={alt} className="w-full" loading="lazy" decoding="async" />;
}

export function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNav />

      <main>
        <AmHero />

        <LazySection id="projects" className="w-full bg-black text-white" minHeight="80vh">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] border-t border-white/10 py-20">
            <h2 className="text-4xl font-semibold tracking-tight">Projects</h2>
            <div className="mt-10">
              <ProjectScroll>
                <div className="projects-card">
                  <TiltCard>
                    <Photo src="images/tractor-cover.png" alt="Team F1 rough terrain tractor on a classroom table." />
                    <div className="px-4 pb-5">
                      <h3 className="text-xl font-semibold">Rough terrain tractor</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-200">
                        I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction. Ground speed was
                        15.2 cm/s against about 15.3 cm/s predicted.
                      </p>
                      <Button href="#case" color="link-color" size="sm" className="mt-3">
                        Read the case study
                      </Button>
                    </div>
                  </TiltCard>
                </div>
                <div className="projects-card">
                  <TiltCard>
                    <Photo src="images/winch-results.png" alt="Winch results for light and heavy loads, axle versus 6-inch wheel." />
                    <div className="px-4 pb-5">
                      <h3 className="text-xl font-semibold">Winch retrofit</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-200">
                        I programmed the VEX brain, helped build the winch, and tested it. A 6-inch wheel was 13% faster on
                        the light load and 20% faster on the heavy load, and it drew more power.
                      </p>
                    </div>
                  </TiltCard>
                </div>
                <div className="projects-card">
                  <TiltCard>
                    <Photo src="images/beaker-design.png" alt="Hand placing a foam-faced cam on a six-wedge puzzle plate." />
                    <div className="px-4 pb-5">
                      <h3 className="text-xl font-semibold">Beaker challenge</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-200">
                        With Ishaan and Krishna, I worked on a 3D-printed plate for 16, 22, and 30 cm beakers. Cams matched
                        132.5, 180, and 260 mm. The holder is 1.8 cm tall and can still be pulled apart on purpose.
                      </p>
                    </div>
                  </TiltCard>
                </div>
                <div className="projects-card">
                  <TiltCard>
                    <Photo src="images/reverse.png" alt="Visual analysis of a machine: 17 by 17 by 11 inches, 5 pounds, no wheels." />
                    <div className="px-4 pb-5">
                      <h3 className="text-xl font-semibold">Syringe machine</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-200">
                        With Ishaan, Krishna, and Vansh, I studied a machine that does not move. About 17 by 17 by 11 inches
                        and 5 pounds. My best read: a motor turns an axle that pushes a syringe.
                      </p>
                    </div>
                  </TiltCard>
                </div>
                <div className="projects-card">
                  <TiltCard>
                    <Photo src="images/latch.png" alt="Latch design: pulling a gear pushes an axle out of a C-channel." />
                    <div className="px-4 pb-5">
                      <h3 className="text-xl font-semibold">Latch</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-200">
                        I drew the sketches. Pulling the gear pushes the axle out of the C-channel so the other channel can
                        move. Teammates noted that it is large, heavy, and not always reliable.
                      </p>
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
            <ResumeSection />
          </div>
        </LazySection>

        <LazySection id="goals" className="border-t border-white/10 overflow-visible" minHeight="80vh">
          <div className="goals-calendar-wrap mx-auto w-[min(1100px,calc(100%-2rem))] overflow-visible py-20">
            <h2 className="text-4xl font-semibold tracking-tight">Goals</h2>
            <GoalsChecklist />
            <MayCalendar />
          </div>
        </LazySection>

        <LazySection id="rail" className="border-t border-white/10" minHeight="80vh">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] py-20">
            <RailProject />
          </div>
        </LazySection>
      </main>
    </div>
  );
}

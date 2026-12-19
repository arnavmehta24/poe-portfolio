import { AmHero } from "@/am/AmHero";
import { CaseStudy } from "@/components/fx/CaseStudy";
import { GoalsChecklist } from "@/components/fx/GoalsChecklist";
import { LazySection } from "@/components/fx/LazySection";
import { ProjectDecks } from "@/components/fx/ProjectDecks";
import { MayCalendar } from "@/components/fx/MayCalendar";
import { RailProject } from "@/components/fx/RailProject";
import { ResumeSection } from "@/components/fx/ResumeSection";
import { SiteNav } from "@/components/SiteNav";
import { Button } from "@/components/base/buttons/button";

export function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNav />

      <main>
        <AmHero />

        <LazySection id="projects" className="w-full bg-black text-white" minHeight="80vh">
          <div className="mx-auto w-[min(1100px,calc(100%-2rem))] border-t border-white/10 py-20">
            <h2 className="text-4xl font-semibold tracking-tight">Projects</h2>
            <div className="mt-6">
              <Button href="#case" color="link-color" size="sm">
                Read the tractor case study
              </Button>
            </div>
            <ProjectDecks />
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

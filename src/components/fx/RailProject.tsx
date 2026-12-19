import { lazy, Suspense } from "react";
import { asset } from "@/lib/assets";
import { FocusLens } from "@/components/fx/FocusLens";

const RailScene = lazy(() =>
  import("@/components/fx/RailScene").then((module) => ({ default: module.RailScene })),
);

export function RailProject() {
  return (
    <div className="rail-project">
      <p className="case-kicker">Engineering Studio · EMR-MU-2</p>
      <h2>Electromagnetic unloading rail</h2>
      <p className="rail-lead">
        I am building a magnetic-unloading rail, not a hovering train. A 45 g car stays on a 400 mm ring banked at 25°.
        Ceramic ferrite magnets under the path unload part of the wheel load. Coils give a short push, then turn off. The
        score is how far the car coasts. I am using no neodymium.
      </p>

      <div className="rail-gallery">
        <img src={asset("images/rail-studio.png")} alt="CAD render of the EMR-MU-2 ring with coils, cassettes, and a red car." />
        <img src={asset("images/rail-assembly.png")} alt="Top and isometric assembly views of the EMR-MU-2 CAD." />
        <img src={asset("images/rail-stl.png")} alt="STL snapshot of the EMR-MU-2 assembly mesh." />
      </div>

      <div className="rail-facts">
        <article>
          <h3>What the repo actually is</h3>
          <p>
            The design files describe a captive, contact-guided ferrite rail. Wheels and guides stay load-bearing. Paper
            design and computer models exist. Nothing physical is proven. Magnet force, coils, heat, containment, and coast
            are still marked PHYSICAL_PENDING. There is no measurements folder with lab rows.
          </p>
        </article>
        <article>
          <h3>Classroom MVP</h3>
          <p>
            In my MVP spec I chose a 400 mm ring, 24 ceramic blocks, a 45 g car with wheels down, and one coil pair so the
            push is the same each run. My hypothesis: near 50% unloading and the coil off, the car coasts at least 1.4 m.
            That 1.4 m is a prediction, not a measured result. The test plan is 20 runs with magnets and 20 without, tape on
            the centerline.
          </p>
        </article>
        <article>
          <h3>Full MU-2 design</h3>
          <p>
            The current spec keeps 24 ceramic blocks in eight cassettes, a finished car mass of 42–48 g, and eight coil
            stations with two coils each. Coast distance stays the metric. I will not treat virtual-lab numbers as hardware
            results.
          </p>
        </article>
      </div>

      <div className="may-rail-model">
        <FocusLens>
          <Suspense fallback={<div className="may-rail-fallback" />}>
            <RailScene />
          </Suspense>
        </FocusLens>
      </div>
    </div>
  );
}

import { asset } from "@/lib/assets";

export function RailProject() {
  return (
    <div className="rail-project">
      <p className="case-kicker">Engineering Studio · EMR-MU-2</p>
      <h2>Electromagnetic unloading rail</h2>
      <p className="rail-lead">
        I am building a magnetic-unloading rail, not a hovering train. A 45 g car stays on a 400 mm ring
        banked at 25°. Ceramic ferrite magnets under the path unload part of the wheel load. Coils give a
        short push, then turn off. The score is how far the car coasts. I am using no neodymium.
      </p>

      <div className="rail-gallery">
        <img
          src={asset("images/rail-assembly.png")}
          alt="CAD assembly of the EMR-MU-2 banked ring from the project repo."
        />
        <img
          src={asset("images/rail-geometry.png")}
          alt="Top and isometric CAD views of the EMR-MU-2 assembly."
        />
        <img
          src={asset("images/rail-stl.png")}
          alt="Snapshot of the EMR-MU-2 assembly STL from the project repo."
        />
        <img
          src={asset("images/rail-studio.png")}
          alt="Repo diagram of the red car on a banked sector with ceramic blocks and coils."
        />
      </div>

      <div className="rail-facts">
        <article>
          <h3>What the repo actually is</h3>
          <p>
            The design files describe a captive, contact-guided ferrite rail. Wheels, side rollers, and
            anti-lift wings stay load-bearing. Paper design and computer models exist. Nothing physical is
            proven. Magnet force, coils, heat, containment, and coast are still marked PHYSICAL_PENDING.
            There is no measurements folder with lab rows.
          </p>
        </article>
        <article>
          <h3>Classroom MVP</h3>
          <p>
            In my MVP spec I chose a 400 mm ring, 24 ceramic blocks, a 45 g car with wheels down, and one
            coil pair so the push is the same each run. My hypothesis: near 50% unloading and the coil off,
            the car coasts at least 1.4 m. That 1.4 m is a prediction, not a measured result. The test plan
            is 20 runs with magnets and 20 without, tape on the centerline.
          </p>
        </article>
        <article>
          <h3>Full MU-2 design</h3>
          <p>
            The current spec keeps 24 ceramic blocks in eight cassettes, a finished car mass of 42–48 g, and
            eight coil stations with two coils each. Coast distance stays the metric. I will not treat
            virtual-lab numbers as hardware results.
          </p>
        </article>
      </div>
    </div>
  );
}

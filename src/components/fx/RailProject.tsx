import { asset } from "@/lib/assets";

export function RailProject() {
  return (
    <div className="rail-project">
      <p className="case-kicker">Engineering Studio · EMR-MU-2</p>
      <h2>Electromagnetic unloading rail</h2>
      <p className="rail-lead">
        I am building a rail that uses magnets to take some weight off the wheels. It is not a hovering
        train. A 45 g car stays on a 400 mm ring banked at 25°. Ceramic ferrite magnets under the path
        unload part of the wheel load. Coils give a short push, then turn off. I score it by how far the
        car coasts. I am using no neodymium.
      </p>

      <div className="rail-gallery">
        <figure>
          <img
            src={asset("images/rail-assembly.png")}
            alt="CAD of the EMR-MU-2 banked ring."
          />
          <figcaption className="image-caption">This is an image of the rail.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-geometry.png")}
            alt="Top and isometric CAD views of EMR-MU-2."
          />
          <figcaption className="image-caption">This is an image of the views.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-stl.png")}
            alt="STL snapshot of the EMR-MU-2 assembly."
          />
          <figcaption className="image-caption">This is an image of the model.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-studio.png")}
            alt="Red car on a banked sector with ceramic blocks and coils."
          />
          <figcaption className="image-caption">This is an image of the car.</figcaption>
        </figure>
      </div>

      <div className="rail-facts">
        <article>
          <h3>Where the project is now</h3>
          <p>
            The design files describe a captive ferrite rail. The car stays in contact and is guided. Wheels,
            side rollers, and anti-lift wings still carry load. I have a paper design and computer models.
            Nothing physical is proven yet. I have not measured magnet force, the coils, heat, containment, or coast.
          </p>
        </article>
        <article>
          <h3>Classroom MVP</h3>
          <p>
            In my MVP spec I chose a 400 mm ring, 24 ceramic blocks, a 45 g car with wheels down, and one
            coil pair so the push is the same each run. My hypothesis: near 50% unloading, with the coil
            off, the car coasts at least 1.4 m. That 1.4 m is a prediction, not a measured result. I plan
            20 runs with magnets and 20 without, with tape on the centerline.
          </p>
        </article>
        <article>
          <h3>Full MU-2 design</h3>
          <p>
            The current spec keeps 24 ceramic blocks in eight cassettes, a finished car mass of 42–48 g, and
            eight coil stations with two coils each. Coast distance is still the score. I will not treat
            virtual-lab numbers as hardware results.
          </p>
        </article>
      </div>
    </div>
  );
}

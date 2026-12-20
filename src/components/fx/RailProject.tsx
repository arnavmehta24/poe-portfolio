import { asset } from "@/lib/assets";

export function RailProject() {
  return (
    <div className="rail-project">
      <p className="case-kicker">Engineering Studio</p>
      <h2>Electromagnetic rail</h2>
      <p className="rail-lead">
        I am building a rail that uses magnets to lighten a small car. The car stays on the track.
      </p>

      <div className="rail-gallery">
        <figure>
          <img
            src={asset("images/rail-assembly.png")}
            alt="Computer-aided design of the electromagnetic rail."
          />
          <figcaption className="image-caption">This is an image of the rail.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-geometry.png")}
            alt="Top and isometric computer-aided design views of the rail."
          />
          <figcaption className="image-caption">This is an image of the views.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-stl.png")}
            alt="3D model of the rail."
          />
          <figcaption className="image-caption">This is an image of the model.</figcaption>
        </figure>
        <figure>
          <img
            src={asset("images/rail-studio.png")}
            alt="A small car on the rail."
          />
          <figcaption className="image-caption">This is an image of the car.</figcaption>
        </figure>
      </div>

      <div className="rail-facts">
        <article>
          <h3>Where the project is now</h3>
          <p>
            It is still on my computer. I have not done much of the build yet. Most of that is next
            semester.
          </p>
        </article>
        <article>
          <h3>Classroom MVP</h3>
          <p>
            My classroom plan is a small car on a ring. Magnets sit under the track. One push starts the
            car, then I see how far it goes.
          </p>
        </article>
        <article>
          <h3>Full MU-2 design</h3>
          <p>
            The full design is the computer model I have now. It is a ring with magnets and a small car.
            I have not built it yet.
          </p>
        </article>
      </div>
    </div>
  );
}

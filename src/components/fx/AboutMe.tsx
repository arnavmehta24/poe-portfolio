import { asset } from "@/lib/assets";

export function AboutMe() {
  return (
    <section className="about-me" id="about">
      <figure className="about-photo-wrap">
        <img
          className="about-photo"
          src={asset("images/arnav-headshot.png")}
          alt="Headshot of Arnav Mehta."
        />
        <figcaption className="image-caption">This is an image of me.</figcaption>
      </figure>
      <div className="about-copy">
        <p className="case-kicker">About me</p>
        <h2>Arnav Mehta</h2>
        <p>
          I am a sophomore at Amador Valley High School. I am in Honors Principles of Engineering.
          I want to work in Formula 1 or AI when I grow up.
        </p>
        <p>
          My strength is building neural network architectures, including physics-informed neural
          networks and liquid time-constant networks.
        </p>
        <a className="about-case-link" href="#case">
          See the tractor case study
        </a>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";

const SKILLS = [
  {
    title: "VEX",
    body: "I programmed the VEX brain on the winch and helped build it.",
    src: "images/slides/winch-04.png",
    alt: "Winch build photos and the motor, brain, and battery wiring.",
    caption: "This is an image of the winch.",
  },
  {
    title: "CAD",
    body: "I use computer-aided design to model parts before I build them.",
    src: "images/rail-assembly.png",
    alt: "Computer-aided design of the electromagnetic rail.",
    caption: "This is an image of the rail.",
  },
  {
    title: "Neural networks",
    body: "I build physics-informed neural networks and liquid time-constant networks in PyTorch.",
    src: "images/pinn-loss.png",
    alt: "PINN training loss over epochs.",
    caption: "This is an image of the loss.",
  },
];

export function ResumeSection() {
  const [openSkill, setOpenSkill] = useState<(typeof SKILLS)[number] | null>(null);
  const [scrollOpen, setScrollOpen] = useState(false);

  useEffect(() => {
    if (!openSkill) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenSkill(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSkill]);

  return (
    <div className="resume-section">
      <h2 className="text-4xl font-semibold tracking-tight">Resume</h2>
      <p className="resume-lead">
        Principles of Engineering. I build parts, write code, and use computer-aided design.
      </p>

      <div className="resume-grid">
        {SKILLS.map((skill) => (
          <button
            key={skill.title}
            type="button"
            className="resume-card"
            onClick={() => setOpenSkill(skill)}
          >
            <img src={asset(skill.src)} alt={skill.alt} loading="lazy" decoding="async" />
            <span className="image-caption">{skill.caption}</span>
            <span className="resume-card-copy">
              <strong>{skill.title}</strong>
              <span>{skill.body}</span>
            </span>
          </button>
        ))}
      </div>

      <article className="resume-document">
        <h3>Arnav Mehta</h3>
        <p className="resume-document-kicker">Principles of Engineering</p>
        <p>VEX, computer-aided design, and neural networks.</p>

        <h4>Skills</h4>
        <ul>
          <li>VEX</li>
          <li>CAD</li>
          <li>Neural networks</li>
          <li>Creative thinking</li>
        </ul>

        <h4>Rough terrain tractor, Team F1</h4>
        <p>I built the gearbox for the Team F1 tractor.</p>

        <h4>Winch retrofit</h4>
        <p>I programmed the VEX brain and helped build the winch.</p>

        <h4>Beaker challenge</h4>
        <p>I worked on a holder for the beakers.</p>

        <h4>Electromagnetic rail</h4>
        <p>I am building a rail that uses magnets to lighten a small car. It is still on my computer.</p>

        <h4>Honors Principles of Engineering</h4>
        <p>I drew the latch sketches for the VEX C-channel latch.</p>

        <h4>Introduction to Engineering Design</h4>
        <p>I reverse-engineered a mechanical pencil and built tennis automata.</p>

        <a className="resume-pdf-link" href={asset("resume.pdf")}>
          Download the printable resume
        </a>
      </article>

      <div className="skill-evidence">
        <h3>Creative thinking</h3>
        <p>
          One technical skill I learned this year is creative thinking. A VEX project is not just a
          computer-aided design model. I have to build it, make it work, and deal with the electronics.
        </p>
        <div className="skill-evidence-grid">
          <figure>
            <img src={asset("images/slides/winch-04.png")} alt="Winch build photos and the motor, brain, and battery wiring." />
            <figcaption className="image-caption">This is an image of the winch.</figcaption>
          </figure>
          <figure>
            <img src={asset("images/slides/tractor-06.png")} alt="Square steel frame with the brain, battery, and motor." />
            <figcaption className="image-caption">This is an image of the build.</figcaption>
          </figure>
        </div>
      </div>

      <div className="skill-evidence">
        <h3>Neural network loss</h3>
        <p>
          I train physics-informed neural networks and liquid time-constant networks. These plots show
          the loss while the models learn. On held-out tests, the physics-informed neural network mean
          squared error was 0.000065 on a parabola and 0.000032 on a degree 4 polynomial. The 4-cycle
          sine error was 0.00112. The liquid time-constant network test error was 0.000011.
        </p>
        <div className="loss-grid">
          <figure>
            <img src={asset("images/pinn-loss.png")} alt="PINN training loss over epochs." />
            <figcaption className="image-caption">This is an image of the PINN loss.</figcaption>
          </figure>
          <figure>
            <img src={asset("images/ltc-loss.png")} alt="LTC training loss over epochs." />
            <figcaption className="image-caption">This is an image of the LTC loss.</figcaption>
          </figure>
        </div>
      </div>

      <div className={`resume-scroll${scrollOpen ? " is-open" : ""}`}>
        <button
          type="button"
          className="resume-scroll-toggle"
          aria-expanded={scrollOpen}
          onClick={() => setScrollOpen((value) => !value)}
        >
          {scrollOpen ? "Close the notes" : "See what I have learned"}
        </button>
        <div className="resume-scroll-sheet" hidden={!scrollOpen}>
          <h3>What I have learned</h3>
          <p>On Team F1 I built the gearbox for the tractor.</p>
          <p>On the winch I programmed the VEX brain and helped build it.</p>
          <p>On the beaker challenge I worked on a holder for the beakers.</p>
          <p>I build physics-informed neural networks and liquid time-constant networks in PyTorch.</p>
          <p>This year I learned creative thinking by building VEX machines, not just drawing them.</p>
          <p>In Honors Principles of Engineering I drew the latch sketches for the VEX C-channel latch.</p>
          <p>
            Last year in Introduction to Engineering Design I reverse-engineered a mechanical pencil and
            built tennis automata.
          </p>
          <a className="resume-pdf-link" href={asset("resume.pdf")}>
            Download the printable resume
          </a>
        </div>
      </div>

      {openSkill ? (
        <div className="resume-lightbox" role="dialog" aria-modal="true" aria-label={openSkill.title}>
          <button type="button" className="resume-lightbox-close" onClick={() => setOpenSkill(null)}>
            Close
          </button>
          <img src={asset(openSkill.src)} alt={openSkill.alt} />
          <div>
            <h3>{openSkill.title}</h3>
            <p>{openSkill.body}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

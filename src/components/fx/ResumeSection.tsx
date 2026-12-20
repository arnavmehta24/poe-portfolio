import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";

const SKILLS = [
  {
    title: "Gearbox design",
    body: "I built the Team F1 one-stage gearbox. 24 teeth drive 60 teeth, a 2.5:1 reduction, on a VEX V5 motor with an 18:1 cartridge.",
    src: "images/slides/tractor-03.png",
    alt: "Team F1 gear train: 24-tooth driver, 60-tooth driven gear, 2.5:1.",
  },
  {
    title: "Measured tests",
    body: "I read motor RPM, power, and torque off the brain, then compared ground speed with the 2.5:1 prediction.",
    src: "images/slides/tractor-07.png",
    alt: "Tractor tests for RPM, power, torque, and ground speed.",
  },
  {
    title: "VEX programming",
    body: "On the winch retrofit I put the code in the brain, helped design and build, and tested a bare axle against a 6-inch wheel.",
    src: "images/slides/winch-10.png",
    alt: "Winch results for the axle and the 6-inch wheel.",
  },
  {
    title: "PLA fabrication",
    body: "The beaker holder is classroom PLA: a six-wedge plate, peg-in-hole cams, and foam grip pads. The print cost $4.25.",
    src: "images/slides/beaker-09.png",
    alt: "Six-wedge puzzle plate from the beaker challenge.",
  },
  {
    title: "Neural networks and PINNs",
    body: "I train a PyTorch DNN and a physics-informed neural network for the 1D advection equation. The PINN adds a physics loss from that PDE.",
    src: "images/pinn-sine-test.png",
    alt: "Sine-wave test: solver target next to a PINN prediction.",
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
      <p className="resume-lead">Principles of Engineering. I build, test, and write down what a number did prove, and what it did not.</p>

      <div className="resume-grid">
        {SKILLS.map((skill) => (
          <button
            key={skill.title}
            type="button"
            className="resume-card"
            onClick={() => setOpenSkill(skill)}
          >
            <img src={asset(skill.src)} alt={skill.alt} loading="lazy" decoding="async" />
            <span className="resume-card-copy">
              <strong>{skill.title}</strong>
              <span>{skill.body}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="resume-document">
        <iframe title="Arnav Mehta resume" src={asset("resume.pdf")} />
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
          <p>
            On Team F1 I owned the gearbox. I geared down because rough terrain needs torque more than speed.
            Ideal wheel torque is about 3.7 N·m. Motor torque is 1.47 N·m. Ground speed was 15.2 cm/s.
            I had predicted about 15.3 cm/s. Flat ground did not show a torque limit.
          </p>
          <p>
            On the winch I programmed the brain and tested a bare axle against a 6-inch wheel. The wheel was
            13% faster on the light load and 20% faster on the heavy load. It also drew more power. Input
            energy stayed within about ±10%.
          </p>
          <p>
            On the beaker challenge I worked on a holder for 16, 22, and 30 cm beakers. The cams matched
            132.5, 180, and 260 mm. The holder is 1.8 cm tall. I can still pull the puzzle apart on purpose.
          </p>
          <p>
            In the PINN work I map a starting wave, time, and speed to a later wave. The DNN learns from
            solver examples. The PINN adds the advection equation as a loss. I do not treat one plot as a
            finished accuracy claim.
          </p>
          <p>
            Last year in Introduction to Engineering Design I reverse-engineered a mechanical pencil, built
            tennis automata, and drew latch sketches, including the VEX C-channel latch.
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

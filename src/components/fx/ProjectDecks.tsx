import { asset } from "@/lib/assets";
import { ProjectScroll } from "@/components/fx/ProjectScroll";

const SLIDES = [
  {
    src: "images/slides/tractor-02.png",
    alt: "The course: speed bumps, a rock garden, and a log.",
    caption: "This is an image of the challenge.",
  },
  {
    src: "images/slides/tractor-03.png",
    alt: "Gear train I built: 24-tooth driver, 60-tooth driven gear, 2.5:1.",
    caption: "This is an image of the gear train.",
  },
  {
    src: "images/slides/tractor-06.png",
    alt: "Square steel frame with the brain, battery, and motor.",
    caption: "This is an image of the build.",
  },
  {
    src: "images/slides/tractor-07.png",
    alt: "Wheels-up and ground tests for RPM, power, torque, and speed.",
    caption: "This is an image of the measurements.",
  },
  {
    src: "images/slides/winch-04.png",
    alt: "Winch build photos and the motor, brain, and battery wiring.",
    caption: "This is an image of the winch.",
  },
  {
    src: "images/slides/winch-10.png",
    alt: "Winch results for the axle and the 6-inch wheel.",
    caption: "This is an image of the results.",
  },
  {
    src: "images/slides/beaker-02.png",
    alt: "The beaker challenge: hold 16, 22, and 30 cm beakers.",
    caption: "This is an image of the challenge.",
  },
  {
    src: "images/slides/beaker-21.png",
    alt: "Final holder: two mats, a notched hexagon, and a pink locking piece.",
    caption: "This is an image of the holder.",
  },
  {
    src: "images/slides/beaker-22.png",
    alt: "Beaker tests for diameter, strength, shake, and lock-and-turn.",
    caption: "This is an image of the tests.",
  },
  {
    src: "images/slides/reverse-04.png",
    alt: "Views of the syringe machine.",
    caption: "This is an image of the machine.",
  },
  {
    src: "images/slides/reverse-09.png",
    alt: "Labeled guess: a motor turns an axle that pushes a syringe.",
    caption: "This is an image of the analysis.",
  },
  {
    src: "images/slides/latch-04.png",
    alt: "Latch sketches, with the chosen design circled.",
    caption: "This is an image of the sketches.",
  },
  {
    src: "images/slides/latch-03.png",
    alt: "Latch tests with the C-channel and gear.",
    caption: "This is an image of the tests.",
  },
];

export function ProjectDecks() {
  return (
    <ProjectScroll>
      {SLIDES.map((slide) => (
        <article key={slide.src} className="projects-card">
          <img src={asset(slide.src)} alt={slide.alt} loading="lazy" decoding="async" />
          <p className="image-caption">{slide.caption}</p>
        </article>
      ))}
    </ProjectScroll>
  );
}

import { asset } from "@/lib/assets";

type Slide = { src: string; alt: string };

type Project = {
  title: string;
  body: string;
  slides: Slide[];
};

const PROJECTS: Project[] = [
  {
    title: "Rough terrain tractor",
    body: "I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, a 2.5:1 reduction. Ground speed was 15.2 cm/s against about 15.3 cm/s predicted.",
    slides: [
      { src: "images/slides/tractor-01.png", alt: "Team F1 rough terrain tractor title slide with the chassis on a classroom table." },
      { src: "images/slides/tractor-02.png", alt: "Challenge slide: speed bumps, rock garden, and log crossing." },
      { src: "images/slides/tractor-03.png", alt: "As-built gear-train diagram: 24-tooth driver, 60-tooth driven gear, 2.5:1 reduction." },
      { src: "images/slides/tractor-05.png", alt: "Initial design sketches for the tractor and gear ratio." },
      { src: "images/slides/tractor-06.png", alt: "Build slide: square steel frame, brain, battery, and motor on the cross plate." },
      { src: "images/slides/tractor-07.png", alt: "Testing slide: wheels-up versus ground RPM, power, torque, and ground speed." },
      { src: "images/slides/tractor-08.png", alt: "Improvement slide comparing the first wheel modules with the final steel frame." },
      { src: "images/slides/tractor-16.png", alt: "My gearbox slide from the Team F1 deck." },
    ],
  },
  {
    title: "Winch retrofit",
    body: "I programmed the VEX brain, helped build the winch, and tested it. A 6-inch wheel was 13% faster on the light load and 20% faster on the heavy load, and it drew more power.",
    slides: [
      { src: "images/slides/winch-02.png", alt: "Winch team roles slide, including my programmer, designer, and tester role." },
      { src: "images/slides/winch-04.png", alt: "Winch build photos and the motor, brain, and battery schematic." },
      { src: "images/slides/winch-08.png", alt: "Winch problems slide: unstable frame, battery drop, and motor bugs at higher RPM." },
      { src: "images/slides/winch-09.png", alt: "Winch analysis slide comparing lift time, power, efficiency, and reliability." },
      { src: "images/slides/winch-10.png", alt: "Winch results for light and heavy loads, axle versus 6-inch wheel." },
    ],
  },
  {
    title: "Beaker challenge",
    body: "With Ishaan and Krishna, I worked on a 3D-printed plate for 16, 22, and 30 cm beakers. Cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall and can still be pulled apart on purpose.",
    slides: [
      { src: "images/slides/beaker-02.png", alt: "Beaker challenge problem slide for 16, 22, and 30 cm beakers." },
      { src: "images/slides/beaker-08.png", alt: "Design slide: 3D-printed plate with adjustable peg-in-hole cams." },
      { src: "images/slides/beaker-09.png", alt: "Six-wedge interlocking puzzle plate slide." },
      { src: "images/slides/beaker-21.png", alt: "Final solution architecture: dual mats, notched hexagon, and pink locking piece." },
      { src: "images/slides/beaker-22.png", alt: "Beaker test table: diameter match, structural integrity, shake, and lock-and-turn." },
      { src: "images/slides/beaker-24.png", alt: "Cost slide: PLA parts totaling $4.25, under the $5 target." },
    ],
  },
  {
    title: "Syringe machine",
    body: "With Ishaan, Krishna, and Vansh, I studied a machine that does not move. About 17 by 17 by 11 inches and 5 pounds. My best read: a motor turns an axle that pushes a syringe.",
    slides: [
      { src: "images/slides/reverse-03.png", alt: "Visual analysis: 17 by 17 by 11 inches, 5 pounds, no wheels, broken." },
      { src: "images/slides/reverse-04.png", alt: "Overall views of the syringe machine from the reverse-engineering deck." },
      { src: "images/slides/reverse-05.png", alt: "More overall views of the frame, motor, and syringe." },
      { src: "images/slides/reverse-07.png", alt: "Detail shot and sound notes from the reverse-engineering deck." },
      { src: "images/slides/reverse-09.png", alt: "Labeled guess: motor turns an axle that pushes a syringe." },
      { src: "images/slides/reverse-11.png", alt: "Functional analysis of the input, motion, and liquid output." },
    ],
  },
  {
    title: "Latch",
    body: "I drew the sketches. Pulling the gear pushes the axle out of the C-channel so the other channel can move. Teammates noted that it is large, heavy, and not always reliable.",
    slides: [
      { src: "images/slides/latch-02.png", alt: "Latch original design: pulling the gear pushes the axle out of the C-channel." },
      { src: "images/slides/latch-03.png", alt: "Latch testing photos of the C-channel, gear, and notebook sketch." },
      { src: "images/slides/latch-04.png", alt: "Latch concept sketches and the chosen design circled in the notebook." },
      { src: "images/slides/latch-05.png", alt: "Latch team contributions, including that I drew the sketches." },
    ],
  },
];

export function ProjectDecks() {
  return (
    <div className="project-decks">
      {PROJECTS.map((project) => (
        <article key={project.title} className="project-deck">
          <h3>{project.title}</h3>
          <p>{project.body}</p>
          <div className="project-slides">
            {project.slides.map((slide) => (
              <img
                key={slide.src}
                src={asset(slide.src)}
                alt={slide.alt}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

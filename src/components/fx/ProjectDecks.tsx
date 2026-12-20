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
    body: "I owned the gearbox. A 24-tooth gear drives a 60-tooth gear, so the reduction is 2.5:1. Ground speed was 15.2 cm/s. I had predicted about 15.3 cm/s.",
    slides: [
      { src: "images/slides/tractor-01.png", alt: "Team F1 tractor sitting on a classroom table." },
      { src: "images/slides/tractor-02.png", alt: "The course: speed bumps, a rock garden, and a log." },
      { src: "images/slides/tractor-03.png", alt: "Gear train I built: 24-tooth driver, 60-tooth driven gear, 2.5:1." },
      { src: "images/slides/tractor-05.png", alt: "First sketches of the tractor and the gear ratio." },
      { src: "images/slides/tractor-06.png", alt: "Square steel frame with the brain, battery, and motor on the cross plate." },
      { src: "images/slides/tractor-07.png", alt: "Wheels-up and ground tests for RPM, power, torque, and speed." },
      { src: "images/slides/tractor-08.png", alt: "The first wheel modules next to the final steel frame." },
      { src: "images/slides/tractor-16.png", alt: "My gearbox slide from the Team F1 deck." },
    ],
  },
  {
    title: "Winch retrofit",
    body: "I programmed the VEX brain, helped build the winch, and tested it. The 6-inch wheel was 13% faster on the light load and 20% faster on the heavy load. It also drew more power.",
    slides: [
      { src: "images/slides/winch-02.png", alt: "Winch team roles. I was programmer, designer, and tester." },
      { src: "images/slides/winch-04.png", alt: "Winch build photos, plus the motor, brain, and battery wiring." },
      { src: "images/slides/winch-08.png", alt: "Winch problems: shaky frame, battery drop, and motor bugs at higher RPM." },
      { src: "images/slides/winch-09.png", alt: "Winch notes on lift time, power, efficiency, and reliability." },
      { src: "images/slides/winch-10.png", alt: "Winch results for light and heavy loads, axle versus 6-inch wheel." },
    ],
  },
  {
    title: "Beaker challenge",
    body: "Ishaan, Krishna, and I made a 3D-printed plate for 16, 22, and 30 cm beakers. The cams matched 132.5, 180, and 260 mm. The holder is 1.8 cm tall. I can still pull it apart on purpose.",
    slides: [
      { src: "images/slides/beaker-02.png", alt: "The beaker challenge: 16, 22, and 30 cm beakers." },
      { src: "images/slides/beaker-08.png", alt: "3D-printed plate with peg-in-hole cams I can swap." },
      { src: "images/slides/beaker-09.png", alt: "Six-wedge interlocking puzzle plate." },
      { src: "images/slides/beaker-21.png", alt: "Final holder: two mats, a notched hexagon, and a pink locking piece." },
      { src: "images/slides/beaker-22.png", alt: "Beaker tests: diameter match, strength, shake, and lock-and-turn." },
      { src: "images/slides/beaker-24.png", alt: "PLA parts cost $4.25, under the $5 target." },
    ],
  },
  {
    title: "Syringe machine",
    body: "Ishaan, Krishna, Vansh, and I studied a machine that does not move. It is about 17 by 17 by 11 inches and 5 pounds. My best guess: a motor turns an axle that pushes a syringe.",
    slides: [
      { src: "images/slides/reverse-03.png", alt: "The machine: 17 by 17 by 11 inches, 5 pounds, no wheels, broken." },
      { src: "images/slides/reverse-04.png", alt: "Full views of the syringe machine." },
      { src: "images/slides/reverse-05.png", alt: "More views of the frame, motor, and syringe." },
      { src: "images/slides/reverse-07.png", alt: "Close-up of the machine and the sound notes." },
      { src: "images/slides/reverse-09.png", alt: "My labeled guess: a motor turns an axle that pushes a syringe." },
      { src: "images/slides/reverse-11.png", alt: "How I think the input, motion, and liquid output work." },
    ],
  },
  {
    title: "Latch",
    body: "I drew the sketches. Pull the gear and it pushes the axle out of the C-channel, so the other channel can move. My teammates said it is large, heavy, and not always reliable.",
    slides: [
      { src: "images/slides/latch-02.png", alt: "Latch design: pull the gear and the axle comes out of the C-channel." },
      { src: "images/slides/latch-03.png", alt: "Latch tests with the C-channel, gear, and notebook sketch." },
      { src: "images/slides/latch-04.png", alt: "Latch sketches in the notebook, with the chosen design circled." },
      { src: "images/slides/latch-05.png", alt: "Latch team notes, including that I drew the sketches." },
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

import { asset } from "@/lib/assets";

const PROJECTS = [
  {
    title: "Rough terrain tractor",
    src: "images/slides/tractor-01.png",
    alt: "Team F1 tractor on a classroom table.",
    caption: "This is an image of the tractor.",
    body: "I built the gearbox for the Team F1 tractor. It had to cross speed bumps, a rock garden, and a log. I used a 24-tooth gear driving a 60-tooth gear.",
    skill: "Hardware",
    reflection: "This helped me pay attention to the details.",
  },
  {
    title: "Winch retrofit",
    src: "images/slides/winch-04.png",
    alt: "Winch build photos and the motor, brain, and battery wiring.",
    caption: "This is an image of the winch.",
    body: "I programmed the VEX brain, helped build the winch, and tested it. I compared a bare axle with a 6-inch wheel. The wheel was faster and drew more power.",
    skill: "Software",
    reflection: "This helped me think creatively about how the machine works.",
  },
  {
    title: "Beaker challenge",
    src: "images/slides/beaker-21.png",
    alt: "Final holder: two mats, a notched hexagon, and a pink locking piece.",
    caption: "This is an image of the holder.",
    body: "I worked on a holder for 16, 22, and 30 cm beakers. The printed parts cost $4.25. I can still pull the holder apart on purpose.",
    skill: "Fabrication",
    reflection: "This helped me pay attention to how the parts fit together.",
  },
  {
    title: "Syringe machine",
    src: "images/slides/reverse-04.png",
    alt: "Views of the syringe machine.",
    caption: "This is an image of the machine.",
    body: "I studied a machine that does not move. It is about 17 by 17 by 11 inches and 5 pounds. My best guess is that a motor turns an axle that pushes a syringe.",
    skill: "Analysis",
    reflection: "This helped me understand how a machine works.",
  },
  {
    title: "Latch",
    src: "images/slides/latch-04.png",
    alt: "Latch sketches, with the chosen design circled.",
    caption: "This is an image of the sketches.",
    body: "I drew the latch sketches. Pull the gear and it pushes the axle out of the C-channel. The latch is large, and it is not always reliable.",
    skill: "Design",
    reflection: "This helped me think about how the design would actually move.",
  },
];

export function ProjectCards() {
  return (
    <div className="project-cards">
      {PROJECTS.map((project) => (
        <article key={project.title} className="project-card">
          <img src={asset(project.src)} alt={project.alt} loading="lazy" decoding="async" />
          <p className="image-caption">{project.caption}</p>
          <h3>{project.title}</h3>
          <p>{project.body}</p>
          <p className="project-skill">{project.skill}</p>
          <p className="project-reflection">{project.reflection}</p>
        </article>
      ))}
    </div>
  );
}

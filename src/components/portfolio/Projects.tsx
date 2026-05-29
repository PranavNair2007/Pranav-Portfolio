import { SectionHeading } from "./SectionHeading";

const PROJECTS = [
  {
    title: "Logic & Concept Explorations",
    desc: "Python scripts, practice codes, and logic challenges from my coding journey.",
    tags: ["#python", "#logic", "#algorithms"],
  },
  {
    title: "Mini-Learning Journeys",
    desc: "Hands-on experiments, assignments, and demos as I learn new concepts.",
    tags: ["#python", "#git", "#learning"],
  },
  {
    title: "Creative Frontend Experiments",
    desc: "Early web layouts and UI builds — exploring HTML, CSS, and design.",
    tags: ["#html", "#css", "#frontend"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading kicker="The Grand Line" title="Bounty Board" />
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="p-6 bg-card border border-border hover:border-gold transition-colors flex flex-col"
            >
              <div className="text-xs uppercase tracking-widest text-crimson font-bold mb-3">
                Wanted
              </div>
              <h3 className="font-display text-xl text-foreground leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{p.desc}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-secondary text-gold font-mono">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href="#"
                className="mt-5 pt-4 border-t border-border text-sm text-gold hover:text-crimson transition-colors"
              >
                View Code →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

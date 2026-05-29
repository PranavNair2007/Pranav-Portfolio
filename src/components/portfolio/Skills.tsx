import { SectionHeading } from "./SectionHeading";

const STACK: Record<string, string[]> = {
  Languages: ["Python", "HTML"],
  Tools: ["VS Code", "Git & GitHub", "AI Google Studio"],
  "Core Skills": ["Web Development", "Problem Solving", "Logic Building"],
};

const LEARNING = [
  { name: "Advanced Python", progress: 55 },
  { name: "Frontend (HTML/CSS/JS)", progress: 40 },
  { name: "Git Workflow Mastery", progress: 35 },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-5 bg-card/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading kicker="The Arsenal" title="Tech Stack & Tools" />

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(STACK).map(([cat, items]) => (
            <div key={cat} className="p-6 bg-card border border-border">
              <h3 className="font-display tracking-widest text-gold text-sm uppercase mb-4">
                {cat}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((it) => (
                  <span
                    key={it}
                    className="px-3 py-1.5 bg-secondary border border-border text-sm text-foreground hover:border-gold transition-colors cursor-default"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 border border-border bg-card">
          <h3 className="font-display tracking-widest text-gold text-sm uppercase mb-5">
            Currently Learning
          </h3>
          <div className="space-y-4">
            {LEARNING.map((l) => (
              <div key={l.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-foreground">{l.name}</span>
                  <span className="text-gold font-mono">{l.progress}%</span>
                </div>
                <div className="h-1.5 bg-secondary overflow-hidden">
                  <div className="h-full bg-gold" style={{ width: `${l.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  { title: "Student & Builder", desc: "Loves learning through building and experimenting." },
  { title: "Clarity First", desc: "A strong believer in clarity — in code and communication." },
  { title: "Continuous Growth", desc: "Always curious, always improving." },
  { title: "Logic & Creativity", desc: "Solving logic challenges with a creative twist." },
];

export function About() {
  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading kicker="The Crew Identity" title="About Me" />
        <div className="grid md:grid-cols-[260px_1fr] gap-10 items-start">
          <div className="mx-auto md:mx-0">
            <div className="size-52 border border-gold grid place-items-center bg-card font-display text-6xl text-gold">
              PN
            </div>
            <div className="mt-4 text-center text-sm text-muted-foreground">
              Captain of his own journey
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="p-6 bg-card border border-border hover:border-gold transition-colors"
              >
                <h3 className="font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

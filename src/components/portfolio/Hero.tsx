import { useEffect, useState } from "react";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Typewriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[idx % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setSub(current.slice(0, sub.length + 1));
        if (sub.length + 1 === current.length) setTimeout(() => setDel(true), 1600);
      } else {
        setSub(current.slice(0, sub.length - 1));
        if (sub.length === 0) { setDel(false); setIdx((i) => i + 1); }
      }
    }, del ? 40 : 70);
    return () => clearTimeout(t);
  }, [sub, del, idx, words]);

  return (
    <span className="text-gold">
      {sub}
      <span className="cursor-blink ml-0.5">|</span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-5 pt-20">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-block px-3 py-1 border border-gold text-gold text-xs tracking-[0.2em] uppercase mb-6">
          Setting Sail
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
          Hi, I'm <span className="text-gold">Pranav Nair</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-muted-foreground min-h-[2em]">
          <Typewriter words={[
            "Tech enthusiast exploring coding and logic.",
            "Student. Builder. Lifelong learner.",
            "Crafting clean, creative code.",
          ]} />
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollTo("projects")}
            className="bg-gold text-primary-foreground px-7 py-3 font-semibold tracking-wide hover:opacity-90 transition-opacity"
          >
            View My Journey
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="border border-crimson text-crimson hover:bg-crimson hover:text-accent-foreground px-7 py-3 font-semibold tracking-wide transition-colors"
          >
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        scrolled ? "bg-background border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo("home")} className="font-display tracking-widest text-lg">
          PRANAV<span className="text-gold">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-6">
          {NAV.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => scrollTo(n.id)}
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-px bg-foreground mb-1.5" />
          <div className="w-5 h-px bg-foreground mb-1.5" />
          <div className="w-5 h-px bg-foreground" />
        </button>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-border bg-background px-5 py-3 space-y-1">
          {NAV.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => { scrollTo(n.id); setOpen(false); }}
                className="w-full text-left px-3 py-2 text-foreground hover:text-gold transition-colors"
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

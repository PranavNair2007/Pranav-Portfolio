import { useState } from "react";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 px-5 bg-card/40">
      <div className="max-w-5xl mx-auto">
        <SectionHeading kicker="Drop an Anchor" title="Get in Touch" />
        <div className="grid md:grid-cols-2 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
            className="p-6 bg-card border border-border space-y-4"
          >
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">
                Name
              </label>
              <input
                required
                className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border focus:border-gold focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                required
                type="email"
                className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border focus:border-gold focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                required
                rows={4}
                className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border focus:border-gold focus:outline-none transition-colors resize-none"
                placeholder="Your message"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gold text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition-opacity"
            >
              {sent ? "Message Sent" : "Send Message"}
            </button>
          </form>

          <div className="space-y-4">
            <ContactCard
              label="Email"
              value="2025.pranavs@isu.ac.in"
              href="mailto:2025.pranavs@isu.ac.in"
            />
            <ContactCard
              label="LinkedIn"
              value="pranav-nair-a7a442378"
              href="https://www.linkedin.com/in/pranav-nair-a7a442378/"
            />
            <div className="p-6 border border-border bg-card">
              <p className="text-sm text-muted-foreground italic">
                "Inherited will, the destiny of an age, and the dreams of people — these are
                things that cannot be stopped."
              </p>
              <p className="mt-3 text-xs text-gold tracking-widest">— GOL D. ROGER</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="block p-5 bg-card border border-border hover:border-gold transition-colors"
    >
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 text-foreground">{value}</div>
    </a>
  );
}

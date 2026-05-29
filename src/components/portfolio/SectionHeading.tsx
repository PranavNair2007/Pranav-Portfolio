export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <div className="text-xs tracking-[0.3em] uppercase text-crimson font-bold">{kicker}</div>
      <h2 className="mt-2 font-display text-3xl md:text-4xl text-foreground">{title}</h2>
      <div className="mt-4 mx-auto w-16 h-px bg-gold" />
    </div>
  );
}

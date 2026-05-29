export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-5 text-center">
      <p className="text-sm text-muted-foreground">
        Thanks for visiting — have a great day.
      </p>
      <p className="mt-2 text-xs text-muted-foreground/70">
        © {new Date().getFullYear()} Pranav Nair
      </p>
    </footer>
  );
}

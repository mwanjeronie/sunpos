import { Link } from "@tanstack/react-router";
import { Sun } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sun shadow-soft">
            <Sun className="h-5 w-5 text-primary-foreground" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            SunPOS
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link
            to="/"
            className="rounded-lg px-3 py-2 text-foreground/80 hover:bg-accent hover:text-foreground"
            activeProps={{ className: "rounded-lg px-3 py-2 bg-accent text-foreground" }}
            activeOptions={{ exact: true }}
          >
            Pay
          </Link>
          <Link
            to="/receive"
            className="rounded-lg px-3 py-2 text-foreground/80 hover:bg-accent hover:text-foreground"
            activeProps={{ className: "rounded-lg px-3 py-2 bg-accent text-foreground" }}
          >
            Receive
          </Link>
          <a
            href="https://docs.li.fi/introduction/solana-ecosystem"
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-lg px-3 py-2 text-foreground/60 hover:text-foreground"
          >
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}

import { Link } from "@tanstack/react-router";
import { GraduationCap, Sparkles } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/universities", label: "Universities" },
  { to: "/courses", label: "Courses" },
  { to: "/aps", label: "APS Matcher" },
  { to: "/careers", label: "Careers" },
  { to: "/chat", label: "AI Chat" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-hero shadow-glow">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight text-foreground">
              VarsityMatch <span className="text-gradient">AI</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Your future, simplified
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "rounded-full px-3 py-1.5 text-sm font-medium bg-accent text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/chat"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
        >
          <Sparkles className="h-4 w-4" />
          Ask AI
        </Link>
      </div>
    </header>
  );
}

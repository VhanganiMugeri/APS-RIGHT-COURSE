import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { programmes } from "@/data/programmes";
import { Briefcase, Search, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/careers")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Career Paths — VarsityMatch AI" },
      { name: "description", content: "Explore careers linked to South African university programmes." },
    ],
  }),
});

const KEY_CAREERS = [
  "Software Developer", "Accountant", "Engineer", "Lawyer", "Psychologist",
  "Teacher", "Nurse", "Architect", "Designer", "Manager", "Entrepreneur",
  "Marketing", "Financial", "Actuary", "Analyst", "Consultant", "Researcher",
];

function findProgrammesForCareer(career: string) {
  const c = career.toLowerCase();
  return programmes.filter((p) => p.career.toLowerCase().includes(c)).slice(0, 8);
}

function Page() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return KEY_CAREERS;
    return KEY_CAREERS.filter((c) => c.toLowerCase().includes(ql));
  }, [q]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl gradient-mint flex items-center justify-center shadow-glow">
          <Briefcase className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Career Paths</h1>
          <p className="text-muted-foreground text-sm">See which courses lead to the career you want.</p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-full bg-card border border-border/60 shadow-soft pl-5 pr-2 py-2 max-w-xl">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a career (e.g. engineer)" className="flex-1 bg-transparent outline-none text-sm py-1.5" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filtered.map((career) => {
          const matches = findProgrammesForCareer(career);
          if (matches.length === 0) return null;
          return (
            <div key={career} className="rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{career}</h2>
                <span className="text-xs text-muted-foreground">{matches.length} pathways</span>
              </div>
              <div className="mt-3 space-y-2">
                {matches.map((p) => (
                  <Link
                    key={p.id}
                    to="/courses/$code"
                    params={{ code: p.id }}
                    className="group flex items-center justify-between rounded-xl border border-border/60 bg-background px-3 py-2.5 hover:bg-accent transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{p.programme}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.faculty}</div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-bold text-deep">APS {p.apsMin || "—"}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-deep group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

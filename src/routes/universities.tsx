import { createFileRoute, Link } from "@tanstack/react-router";
import { universities, programmes, campusFullName } from "@/data/programmes";
import { Building2, MapPin, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/universities")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Universities — VarsityMatch AI" },
      { name: "description", content: "Explore South African universities and their undergraduate programmes." },
    ],
  }),
});

function Page() {
  const ujCampuses = Array.from(new Set(programmes.map((p) => p.campus.split("/").map((s) => s.trim())).flat())).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Universities</h1>
      <p className="text-muted-foreground mt-2">Choose an institution to explore programmes and APS requirements.</p>

      <div className="grid gap-6 lg:grid-cols-3 mt-8">
        {universities.map((u) => (
          <div key={u.id} className="rounded-3xl overflow-hidden border border-border/60 bg-card shadow-soft">
            <div className={`h-36 bg-gradient-to-br ${u.color} flex items-center justify-center`}>
              <div className="text-6xl font-extrabold text-white/95 tracking-tight">{u.short}</div>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{u.name}</h2>
                  <p className="text-sm text-grape font-medium">{u.tagline}</p>
                </div>
                {!u.available && (
                  <span className="rounded-full bg-sun/30 px-2 py-0.5 text-[10px] font-semibold">Coming soon</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{u.description}</p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {u.location}</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {u.campuses.map((c) => (
                  <span key={c} className="rounded-full bg-accent px-2.5 py-1 text-[11px]">{c}</span>
                ))}
              </div>
              {u.available ? (
                <Link to="/courses" search={{ university: u.id }} className="mt-3 inline-flex items-center gap-2 rounded-full gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-glow">
                  <GraduationCap className="h-4 w-4" /> Explore courses
                </Link>
              ) : (
                <button disabled className="mt-3 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-semibold text-muted-foreground cursor-not-allowed">
                  Available soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold flex items-center gap-2"><Building2 className="h-5 w-5 text-deep" /> UJ Campuses</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-5">
          {ujCampuses.map((c) => (
            <div key={c} className="rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
              <div className="text-2xl font-extrabold text-deep">{c}</div>
              <div className="text-sm text-muted-foreground mt-1">{campusFullName(c)}</div>
              <div className="mt-3 text-xs text-muted-foreground">
                {programmes.filter((p) => p.campus.includes(c)).length} programmes
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

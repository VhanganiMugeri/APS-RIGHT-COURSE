import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { programmes, featuredCategories } from "@/data/programmes";
import { Search, ArrowRight, Filter } from "lucide-react";

const searchSchema = z.object({
  category: z.string().optional(),
  university: z.string().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/courses")({
  validateSearch: searchSchema,
  component: Page,
  head: () => ({
    meta: [
      { title: "Course Explorer — VarsityMatch AI" },
      { name: "description", content: "Browse undergraduate university programmes by faculty, APS, and career." },
    ],
  }),
});

function Page() {
  const search = Route.useSearch();
  const [q, setQ] = useState(search.q ?? "");
  const [category, setCategory] = useState<string>(search.category ?? "");
  const [maxAps, setMaxAps] = useState<number>(50);

  const faculties = useMemo(() => Array.from(new Set(programmes.map((p) => p.faculty))), []);
  const [faculty, setFaculty] = useState<string>("");

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return programmes.filter((p) => {
      if (category && p.category !== category) return false;
      if (faculty && p.faculty !== faculty) return false;
      if (p.apsMin && p.apsMin > maxAps) return false;
      if (ql && ![p.programme, p.faculty, p.career, p.code].join(" ").toLowerCase().includes(ql)) return false;
      return true;
    });
  }, [q, category, faculty, maxAps]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Course Explorer</h1>
      <p className="text-muted-foreground mt-2">Search and filter undergraduate programmes from UJ.</p>

      <div className="mt-6 grid lg:grid-cols-[280px_1fr] gap-6">
        {/* Filters */}
        <aside className="rounded-3xl border border-border/60 bg-card p-5 shadow-soft h-fit lg:sticky lg:top-20">
          <div className="flex items-center gap-2 font-semibold mb-4"><Filter className="h-4 w-4" /> Filters</div>

          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Search</label>
          <div className="mt-1 mb-4 flex items-center gap-2 rounded-full bg-muted px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. accounting" className="flex-1 bg-transparent outline-none text-sm" />
          </div>

          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Field</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 mb-4 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
            <option value="">All fields</option>
            {featuredCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Faculty</label>
          <select value={faculty} onChange={(e) => setFaculty(e.target.value)} className="mt-1 mb-4 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
            <option value="">All faculties</option>
            {faculties.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>

          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Max APS: <span className="text-deep font-bold">{maxAps}</span></label>
          <input type="range" min={15} max={50} value={maxAps} onChange={(e) => setMaxAps(Number(e.target.value))} className="mt-2 w-full accent-[oklch(0.55_0.21_255)]" />

          <button
            onClick={() => { setQ(""); setCategory(""); setFaculty(""); setMaxAps(50); }}
            className="mt-4 w-full rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Reset filters
          </button>
        </aside>

        {/* Results */}
        <div>
          <div className="text-sm text-muted-foreground mb-4">{filtered.length} programmes</div>
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((c) => (
              <Link
                key={c.id}
                to="/courses/$code"
                params={{ code: c.id }}
                className="group rounded-2xl border border-border/60 bg-card p-5 shadow-soft hover:-translate-y-0.5 transition-transform"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">{c.category}</span>
                  <span className="text-sm font-bold text-deep shrink-0">APS {c.apsMin || "—"}</span>
                </div>
                <h3 className="font-bold leading-tight">{c.programme}</h3>
                <p className="text-xs text-muted-foreground mt-1">{c.faculty}</p>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{c.career}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Campus: <span className="font-medium text-foreground">{c.campus}</span></span>
                  <span className="inline-flex items-center gap-1 text-deep font-semibold group-hover:gap-2 transition-all">View <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                No programmes match your filters. Try resetting or asking the AI Assistant.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

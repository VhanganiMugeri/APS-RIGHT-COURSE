import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findById, campusFullName } from "@/data/programmes";
import { ArrowLeft, GraduationCap, MapPin, BookOpen, Briefcase, CheckCircle2, XCircle } from "lucide-react";

export const Route = createFileRoute("/courses/$code")({
  component: Page,
  loader: ({ params }) => {
    const p = findById(params.code);
    if (!p) throw notFound();
    return { programme: p };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.programme.programme ?? "Course"} — VarsityMatch AI` },
      { name: "description", content: loaderData?.programme.career.slice(0, 155) ?? "Course details" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Course not found</h1>
      <Link to="/courses" className="mt-4 inline-block text-deep font-semibold">← Back to courses</Link>
    </div>
  ),
});

function Subject({ label, value }: { label: string; value: string }) {
  const notAccepted = /not accepted/i.test(value);
  const empty = !value || value === "";
  return (
    <div className="rounded-xl border border-border/60 bg-card p-4">
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="mt-1.5 flex items-center gap-2">
        {empty ? (
          <span className="text-sm text-muted-foreground">—</span>
        ) : notAccepted ? (
          <><XCircle className="h-4 w-4 text-destructive" /><span className="text-sm">Not accepted</span></>
        ) : (
          <><CheckCircle2 className="h-4 w-4 text-mint" /><span className="text-sm font-medium">{value}</span></>
        )}
      </div>
    </div>
  );
}

function Page() {
  const { programme: p } = Route.useLoaderData();
  const careers = p.career.split(/[,.]\s+/).filter((c: string) => c.length > 3).slice(0, 10);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to courses
      </Link>

      <div className="mt-6 rounded-3xl gradient-hero p-8 sm:p-10 text-white shadow-glow">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-white/20 px-3 py-1 font-semibold">{p.university}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 font-semibold">{p.category}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 font-semibold">Code: {p.code}</span>
        </div>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">{p.programme}</h1>
        <p className="mt-2 text-white/85">{p.faculty} · {p.section}</p>

        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/15 backdrop-blur px-4 py-3">
            <div className="text-[11px] uppercase tracking-wider opacity-80">Minimum APS</div>
            <div className="text-2xl font-extrabold mt-0.5">{p.apsMin || "—"}</div>
            <div className="text-xs opacity-80 mt-1">{p.aps}</div>
          </div>
          <div className="rounded-2xl bg-white/15 backdrop-blur px-4 py-3">
            <div className="text-[11px] uppercase tracking-wider opacity-80">Campus</div>
            <div className="text-lg font-bold mt-0.5 flex items-center gap-1.5"><MapPin className="h-4 w-4" />{p.campus}</div>
            <div className="text-xs opacity-80 mt-1">{p.campus.split("/").map((c: string) => campusFullName(c.trim())).join(" · ")}</div>
          </div>
          <div className="rounded-2xl bg-white/15 backdrop-blur px-4 py-3">
            <div className="text-[11px] uppercase tracking-wider opacity-80">Type</div>
            <div className="text-lg font-bold mt-0.5 flex items-center gap-1.5"><GraduationCap className="h-4 w-4" />Undergraduate</div>
            <div className="text-xs opacity-80 mt-1">{p.section}</div>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold flex items-center gap-2"><BookOpen className="h-5 w-5 text-deep" /> Subject Requirements</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Subject label="English" value={p.english} />
          <Subject label="Mathematics" value={p.maths} />
          <Subject label="Mathematical Literacy" value={p.mathsLit} />
          <Subject label="Technical Mathematics" value={p.techMaths} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold flex items-center gap-2"><Briefcase className="h-5 w-5 text-grape" /> Career Opportunities</h2>
        <div className="mt-4 rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
          <p className="text-sm text-muted-foreground leading-relaxed">{p.career}</p>
          {careers.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {careers.map((c: string, i: number) => (
                <span key={i} className="rounded-full gradient-soft px-3 py-1 text-xs font-medium text-foreground">{c.trim()}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <h2 className="text-lg font-bold">Not sure if this fits you?</h2>
        <p className="text-sm text-muted-foreground mt-1">Ask the AI to compare this with similar courses or check if your APS qualifies.</p>
        <Link to="/chat" className="mt-4 inline-flex items-center gap-2 rounded-full gradient-hero px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
          Ask the AI Assistant
        </Link>
      </section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Sparkles, GraduationCap, Calculator, Briefcase, ArrowRight, Building2 } from "lucide-react";
import { programmes, universities, featuredCategories, searchProgrammes } from "@/data/programmes";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "VarsityMatch AI — Discover Your Future" },
      { name: "description", content: "AI-powered university and career guidance for South African learners. Find courses, APS requirements, and careers in seconds." },
    ],
  }),
});

function Home() {
  const [q, setQ] = useState("");
  const suggestions = useMemo(() => (q.trim() ? searchProgrammes(q, 6) : []), [q]);

  const featuredCourses = useMemo(() => {
    const picks = ["Information Technology", "Computer Science", "Accounting", "Engineering", "Laws", "Psychology"];
    return picks
      .map((p) => programmes.find((x) => x.programme.toLowerCase().includes(p.toLowerCase())))
      .filter(Boolean)
      .slice(0, 6) as typeof programmes;
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium text-foreground/80">
              <Sparkles className="h-3.5 w-3.5 text-grape" />
              AI-powered guidance for South African learners
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Discover Your <span className="text-gradient">Future</span> with AI
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl">
              Find university courses, APS requirements, and career paths instantly. Ask in plain English — VarsityMatch AI does the searching for you.
            </p>

            <div className="relative max-w-xl">
              <div className="flex items-center gap-2 rounded-full bg-card border border-border/60 shadow-soft pl-5 pr-2 py-2">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder='Try "actuarial science" or "APS 28"'
                  className="flex-1 bg-transparent outline-none text-sm py-1.5"
                />
                <Link
                  to="/chat"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-glow"
                >
                  Ask AI <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              {suggestions.length > 0 && (
                <div className="absolute z-20 mt-2 w-full rounded-2xl border border-border/60 bg-card shadow-soft overflow-hidden">
                  {suggestions.map((s) => (
                    <Link
                      key={s.id}
                      to="/courses/$code"
                      params={{ code: s.id }}
                      className="flex items-center justify-between px-4 py-3 text-sm hover:bg-accent"
                    >
                      <div>
                        <div className="font-medium">{s.programme}</div>
                        <div className="text-xs text-muted-foreground">{s.faculty}</div>
                      </div>
                      <div className="text-xs font-semibold text-deep">APS {s.apsMin || "—"}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/aps" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">
                <Calculator className="h-4 w-4 text-deep" /> APS Matcher
              </Link>
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">
                <GraduationCap className="h-4 w-4 text-grape" /> Browse Courses
              </Link>
              <Link to="/careers" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">
                <Briefcase className="h-4 w-4 text-mint" /> Career Paths
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 gradient-hero opacity-30 blur-3xl rounded-full" />
            <img src={heroImg} alt="South African students celebrating their university journey" className="relative w-full rounded-3xl shadow-glow border border-white/40" />
          </div>
        </div>
      </section>

      {/* UNIVERSITIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <SectionHead title="Universities" subtitle="Start by exploring an institution" linkTo="/universities" linkLabel="View all" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {universities.map((u) => (
            <Link
              key={u.id}
              to="/universities"
              className="group relative rounded-3xl overflow-hidden border border-border/60 bg-card shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className={`h-32 bg-gradient-to-br ${u.color} flex items-center justify-center`}>
                <div className="text-5xl font-extrabold text-white/90 tracking-tight">{u.short}</div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold leading-tight">{u.name}</h3>
                  {!u.available && (
                    <span className="rounded-full bg-sun/30 px-2 py-0.5 text-[10px] font-semibold text-foreground/70">Coming soon</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{u.description}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5" /> {u.location}
                </div>
                <div className="pt-2 inline-flex items-center gap-1 text-sm font-semibold text-deep group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <SectionHead title="Featured Courses" subtitle="Popular programmes learners are exploring" linkTo="/courses" linkLabel="Browse all" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {featuredCourses.map((c) => (
            <CourseCard key={c.id} c={c} />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <SectionHead title="Explore by field" subtitle="Pick a category that interests you" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-6">
          {featuredCategories.map((cat, i) => (
            <Link
              key={cat}
              to="/courses"
              search={{ category: cat }}
              className="group rounded-2xl border border-border/60 bg-card p-4 shadow-soft hover:shadow-glow transition-shadow"
            >
              <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${
                ["gradient-hero", "gradient-mint", "gradient-sun", "gradient-soft"][i % 4]
              }`}>
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="font-semibold text-sm leading-tight">{cat}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {programmes.filter((p) => p.category === cat).length} programmes
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="rounded-3xl gradient-hero p-10 sm:p-14 text-white shadow-glow text-center">
          <Sparkles className="h-10 w-10 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Not sure where to start?</h2>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">
            Chat with VarsityMatch AI. Tell it your APS, subjects, or interests — it'll suggest courses and careers that fit you.
          </p>
          <Link
            to="/chat"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-deep shadow-soft hover:scale-105 transition-transform"
          >
            <Sparkles className="h-4 w-4" /> Talk to the AI Assistant
          </Link>
        </div>
      </section>
    </div>
  );
}

function SectionHead({ title, subtitle, linkTo, linkLabel }: { title: string; subtitle: string; linkTo?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
      </div>
      {linkTo && (
        <Link to={linkTo} className="text-sm font-semibold text-deep hover:underline shrink-0">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

function CourseCard({ c }: { c: typeof programmes[number] }) {
  return (
    <Link
      to="/courses/$code"
      params={{ code: c.id }}
      className="group rounded-3xl border border-border/60 bg-card p-5 shadow-soft hover:-translate-y-1 transition-transform block"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-foreground/70">
          {c.category}
        </span>
        <span className="text-sm font-bold text-deep">APS {c.apsMin || "—"}</span>
      </div>
      <h3 className="font-bold leading-tight line-clamp-2">{c.programme}</h3>
      <p className="text-xs text-muted-foreground mt-1">{c.faculty}</p>
      <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{c.career}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-deep group-hover:gap-2 transition-all">
        View course <ArrowRight className="h-4 w-4" />
      </div>
    </Link>
  );
}

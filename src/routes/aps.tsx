import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { matchByAps } from "@/data/programmes";
import { Calculator, ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/aps")({
  component: Page,
  head: () => ({
    meta: [
      { title: "APS Matcher — VarsityMatch AI" },
      { name: "description", content: "Enter your APS score and subjects to instantly see which UJ courses you qualify for." },
    ],
  }),
});

function Page() {
  const [aps, setAps] = useState(30);
  const [hasMaths, setHasMaths] = useState(true);
  const [hasMathsLit, setHasMathsLit] = useState(false);

  const results = useMemo(() => matchByAps(aps, hasMaths, hasMathsLit), [aps, hasMaths, hasMathsLit]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
          <Calculator className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">APS Matcher</h1>
          <p className="text-muted-foreground text-sm">Find courses you qualify for based on your APS score and subjects.</p>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[360px_1fr] gap-6">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft h-fit lg:sticky lg:top-20">
          <div>
            <div className="flex items-baseline justify-between">
              <label className="text-sm font-semibold">Your APS score</label>
              <span className="text-3xl font-extrabold text-gradient">{aps}</span>
            </div>
            <input type="range" min={15} max={48} value={aps} onChange={(e) => setAps(Number(e.target.value))} className="mt-3 w-full accent-[oklch(0.55_0.21_255)]" />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>15</span><span>30</span><span>48</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="text-sm font-semibold mb-2">Maths subject</div>
            <div className="space-y-2">
              <label className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5 cursor-pointer">
                <input type="checkbox" checked={hasMaths} onChange={(e) => setHasMaths(e.target.checked)} className="accent-deep h-4 w-4" />
                <span className="text-sm">Mathematics (Pure Maths)</span>
              </label>
              <label className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5 cursor-pointer">
                <input type="checkbox" checked={hasMathsLit} onChange={(e) => setHasMathsLit(e.target.checked)} className="accent-deep h-4 w-4" />
                <span className="text-sm">Mathematical Literacy</span>
              </label>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Many degrees require Pure Mathematics. Mathematical Literacy is accepted for some humanities and management courses.
            </p>
          </div>

          <Link to="/chat" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full gradient-hero px-4 py-2.5 text-sm font-semibold text-white shadow-glow">
            <Sparkles className="h-4 w-4" /> Ask AI for advice
          </Link>
        </div>

        <div>
          <div className="text-sm text-muted-foreground mb-3">
            <span className="font-semibold text-foreground">{results.length}</span> programmes match your profile
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {results.slice(0, 40).map((c) => (
              <Link
                key={c.id}
                to="/courses/$code"
                params={{ code: c.id }}
                className="group rounded-2xl border border-border/60 bg-card p-4 shadow-soft hover:-translate-y-0.5 transition-transform block"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold leading-tight text-sm">{c.programme}</h3>
                  <span className="text-xs font-bold text-mint shrink-0">APS {c.apsMin}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{c.faculty}</div>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-deep group-hover:gap-2 transition-all">
                  View course <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
            {results.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground text-sm">
                No matches yet — try adjusting your APS or subjects. Don't be discouraged: many universities offer extended or bridging programmes too.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

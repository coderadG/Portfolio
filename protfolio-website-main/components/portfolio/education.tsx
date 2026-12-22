import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Education() {
  const { primary, milestones } = education;
  return (
    <Section id="education" eyebrow="Education" title="Academic milestones">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/30">
                <GraduationCap className="size-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{primary.school}</h3>
                <p className="mt-1 text-muted-foreground">{primary.degree}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{primary.period}</p>
              </div>
            </div>
            <div className="rounded-xl border border-brand/30 bg-brand/10 px-5 py-3 text-center sm:text-right">
              <p className="text-2xl font-semibold text-brand">{primary.score}</p>
              <p className="text-xs text-muted-foreground">{primary.scoreLabel}</p>
            </div>
          </div>
          <div className="relative mt-6 border-t border-border pt-5">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">Key courses</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {primary.courses.map((c) => (
                <li key={c} className="rounded-md border border-border bg-background/60 px-2.5 py-1 text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {milestones.map((m, i) => (
          <Reveal key={m.title} delay={i * 60}>
            <div className="h-full rounded-2xl border border-border bg-card/40 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{m.title}</p>
                <span className="font-mono text-xs text-muted-foreground">{m.year}</span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{m.result}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{m.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

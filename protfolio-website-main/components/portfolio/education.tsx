import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Education() {
  const { primary, entrance } = education;
  return (
    <Section id="education" eyebrow="Education" title="IIT Delhi">
      <Reveal>
        <div className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/30">
                <GraduationCap className="size-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{primary.degree}</h3>
                <p className="mt-1 text-foreground/80">{primary.school}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{primary.period}</p>
              </div>
            </div>
            <div className="rounded-xl border border-brand/30 bg-brand/10 px-5 py-3 text-center sm:text-right">
              <p className="text-2xl font-semibold text-brand">{primary.score}</p>
              <p className="text-xs text-muted-foreground">{primary.scoreLabel}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-2 border-t border-border pt-5 text-sm text-foreground/80">
            <p>
              <span className="text-muted-foreground">Coursework: </span>
              {primary.courses.join(" · ")}
            </p>
            <p>{entrance}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

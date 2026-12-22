import { Award } from "lucide-react";
import { honors, leadership } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Involvement() {
  return (
    <Section
      id="involvement"
      eyebrow="Involvement"
      title="Leadership & recognition"
      description="Campus roles where I teach, organize, and serve — and the scholarships that backed the journey."
    >
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <h3 className="mb-6 text-sm font-medium text-muted-foreground">Positions of responsibility</h3>
          <ol className="relative space-y-8 border-l border-border pl-7">
            {leadership.map((item, i) => (
              <li key={item.org} className="relative">
                <Reveal delay={i * 80}>
                  <span className="absolute top-1.5 -left-[33px] size-3 rounded-full border-2 border-background bg-brand ring-4 ring-brand/15" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-lg font-semibold tracking-tight">{item.role}</h4>
                    <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-sm text-brand">{item.org}</p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-6 text-sm font-medium text-muted-foreground">Honors & scholarships</h3>
          <div className="space-y-4">
            {honors.map((h, i) => (
              <Reveal key={h.title} delay={i * 80}>
                <div className="flex gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-brand/30">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-400/10 text-amber-300 ring-1 ring-amber-300/20">
                    <Award className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <h4 className="font-semibold">{h.title}</h4>
                      <span className="font-mono text-xs text-muted-foreground">{h.year}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{h.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{h.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

import { ArrowUpRight, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-6 border-l border-border pl-7 sm:pl-9">
        {experience.map((job, i) => (
          <li key={`${job.role}-${job.period}`} className="relative">
            <span
              className={
                job.upcoming
                  ? "absolute top-6 -left-[34px] size-3 rounded-full border-2 border-brand bg-background sm:-left-[42px]"
                  : "absolute top-6 -left-[34px] size-3 rounded-full border-2 border-background bg-brand ring-4 ring-brand/15 sm:-left-[42px]"
              }
            />
            <Reveal delay={i * 80}>
              <article className="rounded-2xl border border-border bg-card/60 p-6 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-300 ring-1 ring-red-400/20">
                      <Briefcase className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{job.role}</h3>
                      <p className="text-sm text-brand">{job.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                    {job.upcoming && (
                      <Badge className="bg-brand/15 text-brand ring-1 ring-brand/30">Incoming</Badge>
                    )}
                  </div>
                </div>

                {job.points.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px]">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-foreground/85">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(job.stack.length > 0 || job.links) && (
                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {job.stack.map((s) => (
                      <Badge key={s} variant="secondary" className="font-mono text-[11px] font-normal">
                        {s}
                      </Badge>
                    ))}
                    {job.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-sm text-brand underline-offset-4 hover:underline"
                      >
                        {l.label}
                        <ArrowUpRight className="size-4" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

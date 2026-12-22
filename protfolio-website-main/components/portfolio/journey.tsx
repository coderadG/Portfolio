import { journey } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Journey() {
  return (
    <Section id="journey" eyebrow="Journey" title="How I got here" className="pb-4 sm:pb-8">
      <Reveal>
        <ol
          className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0"
          aria-label="Milestones"
        >
          {journey.map((step, i) => (
            <li key={step.title} className="relative lg:pr-5">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full font-mono text-xs",
                    step.upcoming
                      ? "border border-dashed border-brand/60 text-brand"
                      : "bg-brand/15 text-brand ring-1 ring-brand/30",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < journey.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-px flex-1 bg-gradient-to-r from-brand/40 to-border lg:block"
                  />
                )}
              </div>
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                {step.date}
                {step.upcoming && <span className="ml-2 text-brand">· upcoming</span>}
              </p>
              <h3 className="mt-1 font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

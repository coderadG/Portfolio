import { about } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Strong fundamentals, measured results."
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">Right now</p>
            <ul className="mt-5 space-y-5">
              {about.now.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <span className="mt-1 h-10 w-px shrink-0 bg-gradient-to-b from-brand to-transparent" />
                  <div>
                    <p className="text-sm font-medium text-brand">{item.label}</p>
                    <p className="mt-0.5 text-foreground">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

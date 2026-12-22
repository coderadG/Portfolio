import { skillGroups } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Toolkit">
      <Reveal>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-card/60">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:px-6">
              <dt className="font-mono text-xs tracking-[0.15em] text-brand uppercase sm:pt-0.5">{group.title}</dt>
              <dd className="text-[15px] leading-relaxed text-foreground/85">{group.skills.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

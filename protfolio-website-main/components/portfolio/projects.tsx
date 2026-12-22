import {
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Bot,
  CandlestickChart,
  Globe,
  Medal,
  MessagesSquare,
  RadioTower,
  Smartphone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { moreProjects, profile, projects, type Project, type ProjectIcon } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./brand-icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

const icons: Record<ProjectIcon, typeof Bot> = {
  phone: Smartphone,
  chat: MessagesSquare,
  bot: Bot,
  signal: RadioTower,
  speech: AudioLines,
  chart: CandlestickChart,
  globe: Globe,
};

function Cover({ project }: { project: Project }) {
  const Icon = icons[project.icon];
  const tint = `oklch(0.72 0.14 ${project.hue})`;
  return (
    <div
      className="relative h-40 overflow-hidden border-b border-border"
      style={{
        background: `radial-gradient(120% 120% at 0% 0%, color-mix(in oklch, ${tint} 28%, transparent), transparent 60%), radial-gradient(80% 100% at 100% 100%, color-mix(in oklch, ${tint} 14%, transparent), transparent 70%)`,
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative flex h-full items-end justify-between p-5">
        <div
          className="grid size-12 place-items-center rounded-xl border bg-background/60 backdrop-blur transition-transform duration-500 group-hover:-translate-y-1"
          style={{ borderColor: `color-mix(in oklch, ${tint} 40%, transparent)`, color: tint }}
        >
          <Icon className="size-6" />
        </div>
        <div className="flex flex-col items-end gap-2">
          {project.badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1",
                project.award
                  ? "bg-amber-400/15 text-amber-200 ring-amber-300/30"
                  : "bg-brand/15 text-brand ring-brand/30",
              )}
            >
              {project.award ? <Medal className="size-3.5" /> : <BadgeCheck className="size-3.5" />}
              {project.badge}
            </span>
          )}
          <span className="text-right font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            {project.kind}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      description="Speech AI, low-latency C++, networking, agentic LLM apps, and full-stack web."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 80} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-black/30">
              <Cover project={project} />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs text-muted-foreground">{project.period}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-balance">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

                <ul className="mt-5 space-y-2.5 text-sm">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-foreground/85">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Badge key={s} variant="secondary" className="font-mono text-[11px] font-normal">
                      {s}
                    </Badge>
                  ))}
                </div>

                {project.links.length > 0 && (
                <div className="mt-auto flex gap-2 pt-6">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: link.type === "live" ? "default" : "outline", size: "lg" }),
                        "h-9 px-3.5",
                      )}
                    >
                      {link.type === "code" ? <GithubIcon className="size-4" /> : null}
                      {link.label}
                      {link.type === "live" ? <ArrowUpRight data-icon="inline-end" /> : null}
                    </a>
                  ))}
                </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <h3 className="mb-5 text-sm font-medium text-muted-foreground">Also built</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {moreProjects.map((p) => {
            const body = (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h4 className="font-semibold">
                    {p.title}
                    {p.href && (
                      <ArrowUpRight className="ml-1 inline size-4 text-muted-foreground transition-colors group-hover:text-brand" />
                    )}
                  </h4>
                  <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
                </div>
                <p className="text-xs text-brand">{p.kind}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Badge key={s} variant="outline" className="font-mono text-[11px] font-normal">
                      {s}
                    </Badge>
                  ))}
                </div>
              </>
            );
            const cls = cn(
              "group block h-full rounded-2xl border border-border bg-card/40 p-5",
              p.href && "transition-colors hover:border-brand/40",
            );
            return p.href ? (
              <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <div key={p.title} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 px-4")}
        >
          <GithubIcon className="size-4" />
          More on GitHub
          <ArrowUpRight data-icon="inline-end" />
        </a>
      </Reveal>
    </Section>
  );
}

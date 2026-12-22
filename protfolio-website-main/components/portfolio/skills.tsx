import {
  AlignLeft,
  AudioWaveform,
  Boxes,
  Cable,
  Cloud,
  Cpu,
  FileSearch,
  Languages,
  Link2,
  Mic,
  Repeat,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Volume2,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { skillGroups, type Skill } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { Section } from "./section";

const fallbackIcons: Record<string, LucideIcon> = {
  Verilog: Cpu,
  "Hugging Face": Smile,
  "LLM Fine-Tuning (SFT, GRPO)": SlidersHorizontal,
  "Reinforcement Learning": Repeat,
  RAG: FileSearch,
  LangChain: Link2,
  ASR: Mic,
  TTS: Volume2,
  "CTC Forced Alignment": AlignLeft,
  "Speech Translation": Languages,
  DSP: AudioWaveform,
  "Forward Error Correction": ShieldCheck,
  Qdrant: Boxes,
  AWS: Cloud,
  WebSockets: Cable,
  "REST APIs": Waypoints,
};

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.icon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- tiny remote SVGs; the image optimizer adds nothing here
      <img
        src={skill.icon}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        className={cn("size-[18px]", skill.invert && "invert")}
      />
    );
  }
  const Icon = fallbackIcons[skill.name] ?? Sparkles;
  return <Icon className="size-[18px] text-brand" />;
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My toolkit"
      description="From model fine-tuning and signal processing to C++ systems and deployed web services."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 60}>
            <div className="h-full rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/30">
              <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-sm"
                  >
                    <SkillIcon skill={skill} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

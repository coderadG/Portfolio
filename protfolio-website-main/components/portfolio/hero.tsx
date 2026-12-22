import Image from "next/image";
import { ArrowRight, MapPin, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { profile, stats } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CodeforcesIcon, GithubIcon, LeetcodeIcon, LinkedinIcon } from "./brand-icons";

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: "LeetCode", href: profile.socials.leetcode, Icon: LeetcodeIcon },
  { label: "Codeforces", href: profile.socials.codeforces, Icon: CodeforcesIcon },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="animate-in duration-700 fade-in slide-in-from-bottom-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {profile.headline}
            </p>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Hi, I&apos;m {profile.firstName}.
              <span className="mt-2 block bg-gradient-to-r from-brand via-teal-200 to-sky-300 bg-clip-text text-transparent">
                I build software that holds up.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-[15px]")}>
                See my work
                <ArrowRight data-icon="inline-end" />
              </a>
              <a
                href="#contact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5 text-[15px]")}
              >
                <Mail />
                Get in touch
              </a>
              <div className="ml-1 flex items-center gap-1">
                {socialLinks.map(({ label, href, Icon }) => (
                  <Tooltip key={label}>
                    <TooltipTrigger
                      render={<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} />}
                      className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "size-11")}
                    >
                      <Icon className="size-5" />
                    </TooltipTrigger>
                    <TooltipContent>{label}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] animate-in delay-150 duration-700 fade-in zoom-in-95 lg:max-w-[400px] lg:justify-self-end">
            <div
              aria-hidden
              className="absolute -inset-4 rotate-3 rounded-[2rem] border border-brand/20 bg-brand/5"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl shadow-black/40">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 340px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white/90 backdrop-blur">
                <MapPin className="size-3.5" />
                {profile.location}
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur sm:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col gap-1 p-5 sm:p-6",
                i % 2 === 1 && "border-l border-border",
                i >= 2 && "border-t border-border lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <dt className="order-2 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
              <dd className="order-1 text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

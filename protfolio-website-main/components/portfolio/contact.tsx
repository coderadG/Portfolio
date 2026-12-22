"use client";

import { useState } from "react";
import { Check, Copy, FileText, Mail } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CodeforcesIcon, GithubIcon, LeetcodeIcon, LinkedinIcon } from "./brand-icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

const links = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.socials.github, Icon: GithubIcon },
  { label: "LeetCode", href: profile.socials.leetcode, Icon: LeetcodeIcon },
  { label: "Codeforces", href: profile.socials.codeforces, Icon: CodeforcesIcon },
  { label: "Résumé", href: profile.resumeUrl, Icon: FileText },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch" description={profile.availability}>
      <Reveal>
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-[15px]")}
            >
              <Mail />
              {profile.email}
            </a>
            <Button variant="ghost" size="icon-lg" className="size-11" onClick={copyEmail} aria-label="Copy email address">
              {copied ? <Check className="text-brand" /> : <Copy />}
            </Button>
            <span aria-live="polite" className="text-xs text-brand">
              {copied ? "Copied" : ""}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4")}
              >
                <Icon className="size-4" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

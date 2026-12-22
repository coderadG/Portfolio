"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CodeforcesIcon, GithubIcon, LeetcodeIcon, LinkedinIcon } from "./brand-icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(data: { name: string; email: string; message: string }): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Please enter a valid email.";
  if (data.message.trim().length < 10) errors.message = "A few more words, please (10+ characters).";
  return errors;
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = `Hello from ${data.name.trim()}`;
    const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${key}-error`} className="text-xs text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      description={profile.availability}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
            <p className="text-sm text-muted-foreground">Email me directly</p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="text-lg font-medium break-all underline-offset-4 hover:text-brand hover:underline sm:text-xl"
              >
                {profile.email}
              </a>
              <Button variant="ghost" size="icon-sm" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check className="text-brand" /> : <Copy />}
              </Button>
              <span aria-live="polite" className="text-xs text-brand">
                {copied ? "Copied" : ""}
              </span>
            </div>

            <div className="my-2 h-px bg-border" />

            <p className="text-sm text-muted-foreground">Or find me on</p>
            <div className="flex flex-col gap-2">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 transition-colors hover:border-brand/40"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-[#0a66c2]/15 text-[#5aa6ff]">
                  <LinkedinIcon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium">LinkedIn</span>
                  <span className="block text-xs text-muted-foreground">in/25-radhika-goel</span>
                </span>
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 transition-colors hover:border-brand/40"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                  <GithubIcon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium">GitHub</span>
                  <span className="block text-xs text-muted-foreground">@coderadG</span>
                </span>
              </a>
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 transition-colors hover:border-brand/40"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                  <LeetcodeIcon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium">LeetCode</span>
                  <span className="block text-xs text-muted-foreground">coderadG</span>
                </span>
              </a>
              <a
                href={profile.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 transition-colors hover:border-brand/40"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                  <CodeforcesIcon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium">Codeforces</span>
                  <span className="block text-xs text-muted-foreground">coderadG</span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
            {sent ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center gap-4 text-center" role="status">
                <div className="grid size-14 place-items-center rounded-full bg-brand/15 text-brand ring-1 ring-brand/30">
                  <Mail className="size-6" />
                </div>
                <div>
                  <p className="text-lg font-semibold">Your email app should be open</p>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    Your message is drafted and ready to send. If nothing opened, email me at{" "}
                    <a href={`mailto:${profile.email}`} className="text-brand underline-offset-4 hover:underline">
                      {profile.email}
                    </a>
                    .
                  </p>
                </div>
                <Button variant="outline" size="lg" className="h-9 px-4" onClick={() => setSent(false)}>
                  Write another message
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      className="h-10"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {fieldError("name")}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-10"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {fieldError("email")}
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell me about the role, project, or idea…"
                    className="min-h-36 resize-y"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {fieldError("message")}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">Opens your email app with this message drafted.</p>
                  <button type="submit" className={cn(buttonVariants({ size: "lg" }), "h-10 px-5")}>
                    Send message
                    <Send data-icon="inline-end" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/TactilePrimitives";
import { useTheme } from "@/components/ThemeProvider";

const contactLinks = [
  {
    label: "GitHub",
    handle: "github.com/annshkumarsingh",
    href: profile.socials.github,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/annshkumarsingh",
    href: profile.socials.linkedin,
  },
  {
    label: "LeetCode",
    handle: "leetcode.com/u/annshkumarsingh",
    href: profile.socials.leetcode,
  },
];

export default function Contact() {
  const { sfx } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      sfx("chime", 1.08);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                <span className="text-[var(--accent)] tabular-nums">06</span>
                <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden />
                <span>Contact</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--fg)]">
                Let&apos;s build something reliable.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[var(--fg-secondary)] max-w-xl">
                Open to conversations about backend engineering, scalable
                systems, performance bottlenecks, or interesting engineering
                roles. The fastest way to reach me is email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={`mailto:${profile.email}`}
                    onClick={() => sfx("click", 1.05)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium hover:opacity-90 active:scale-[0.98] transition"
                  >
                    <Mail className="w-4 h-4" aria-hidden />
                    Send an Email
                  </a>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-mono text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] hover:border-[var(--accent-border)] active:scale-[0.98] transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden />
                        <span className="text-[var(--accent)]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden />
                        {profile.email}
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* Links list */}
            <div className="lg:col-span-5 w-full border-t border-[var(--border)]">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx("tick")}
                  className="group flex items-center justify-between gap-4 py-4 border-b border-[var(--border)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {item.label}
                    </p>
                    <p className="font-mono text-xs text-[var(--fg-muted)] mt-0.5">
                      {item.handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

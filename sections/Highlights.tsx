"use client";

import { highlights } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/TactilePrimitives";
import { useTheme } from "@/components/ThemeProvider";

export default function Highlights() {
  const { sfx } = useTheme();

  return (
    <section
      aria-label="Engineering highlights"
      className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/45"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border)]">
          {highlights.map((metric, idx) => {
            const borderPaddingClasses = [
              "sm:pr-8 sm:border-b sm:border-[var(--border)] lg:border-b-0 lg:pl-0 lg:pr-6",
              "sm:pl-8 sm:border-l sm:border-b sm:border-[var(--border)] lg:border-l-0 lg:border-b-0 lg:px-6",
              "sm:pr-8 lg:px-6",
              "sm:pl-8 sm:border-l sm:border-[var(--border)] lg:border-l-0 lg:pl-6 lg:pr-0",
            ][idx];

            return (
              <Reveal
                key={metric.label}
                delay={idx * 0.05}
                className={`group py-8 sm:py-10 flex flex-col justify-between ${borderPaddingClasses ?? ""}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                      0{idx + 1}
                    </span>
                    {metric.beforeAfter ? (
                      <span className="font-mono text-[10px] text-[var(--accent)]">
                        {metric.beforeAfter}
                      </span>
                    ) : null}
                  </div>
                  <p
                    onClick={() => sfx("tick", 0.95 + idx * 0.08)}
                    className="text-3xl md:text-[34px] font-semibold tracking-[-0.035em] text-[var(--fg)] leading-none group-hover:text-[var(--accent)] transition-colors"
                  >
                    <AnimatedCounter value={metric.value} />
                  </p>
                  <p className="mt-2.5 text-sm font-medium text-[var(--fg)]">
                    {metric.label}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {metric.detail}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

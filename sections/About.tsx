"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { education, profile } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { SPRING_SOFT } from "@/components/TactilePrimitives";
import { useTheme } from "@/components/ThemeProvider";

export default function About() {
  const { sfx } = useTheme();

  return (
    <section
      id="about"
      className="border-b border-[var(--border)] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="About"
          title="A bit about how I work"
        />

        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Portrait */}
          <div className="md:col-span-4">
            <motion.div
              whileHover={{ y: -3 }}
              transition={SPRING_SOFT}
              className="relative aspect-[4/5] w-full max-w-[280px] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] shadow-sm"
            >
              <Image
                src="/Me.jpeg"
                alt={profile.name}
                fill
                sizes="(max-width: 768px) 280px, 300px"
                className="object-cover object-top grayscale-[20%] hover:grayscale-0 transition-[filter] duration-500"
              />
            </motion.div>
            <p className="mt-3 font-mono text-[11px] text-[var(--fg-muted)]">
              {profile.location}
            </p>
          </div>

          {/* Bio + Education + Draggable Interests */}
          <div className="md:col-span-8 space-y-8">
            <div className="space-y-4 text-[15px] md:text-base leading-[1.72] text-[var(--fg-secondary)] max-w-2xl">
              <p>
                I like working on backend problems where correctness and speed
                show up in numbers: bulk ingestion engines, Redis caching,
                database transactions, and getting slow multi-second endpoints
                down to predictable response times.
              </p>
              <p>
                Most of the time the fix is straightforward. Measure where the
                time goes, pick reliable tools instead of shiny ones, and keep
                the code readable for whoever touches it next.
              </p>
            </div>

            {/* Education */}
            <div className="pt-6 border-t border-[var(--border)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)] mb-3">
                Education
              </p>
              {education.map((edu) => (
                <div key={edu.institution} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="text-sm font-medium text-[var(--fg)]">
                      {edu.institution}
                    </p>
                    <span className="font-mono text-xs text-[var(--fg-muted)] tabular-nums shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-secondary)]">
                    {edu.degree}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                    {edu.details.join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            {/* Draggable Spring Fidget Interests */}
            <div className="pt-6 border-t border-[var(--border)]">
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                  Outside of Work
                </p>
                <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                  Try dragging these
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {profile.interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    drag
                    dragSnapToOrigin
                    dragElastic={0.45}
                    whileHover={{ scale: 1.05, borderColor: "var(--accent)" }}
                    whileDrag={{
                      scale: 1.12,
                      rotate: i % 2 === 0 ? -4 : 4,
                      zIndex: 20,
                    }}
                    onDragStart={() => sfx("pop", 0.95 + i * 0.06)}
                    onDragEnd={() => sfx("tick", 1.15)}
                    transition={SPRING_SOFT}
                    className="inline-block font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] cursor-grab active:cursor-grabbing select-none shadow-xs"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

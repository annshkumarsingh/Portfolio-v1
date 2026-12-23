"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { SPRING_SNAPPY } from "@/components/TactilePrimitives";
import { useTheme } from "@/components/ThemeProvider";

export default function Skills() {
  const { sfx } = useTheme();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <SectionHeader
              index="03"
              label="Technical Expertise"
              title="Tools, systems & fundamentals"
              description="Grouped by the layers I work in daily, from databases and caching to frontend interfaces."
            />
          </div>

          {selected ? (
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                sfx("tick", 0.9);
              }}
              className="self-start sm:self-auto font-mono text-[11px] px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] cursor-pointer hover:opacity-90 transition sm:-mt-16"
            >
              Pinned: {selected} ×
            </button>
          ) : null}
        </div>

        <div className="border-t border-[var(--border)] -mt-8 md:-mt-10">
          {skillGroups.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.04}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 md:py-6 border-b border-[var(--border)] items-baseline"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                  {group.index}
                </span>
                <h3 className="text-sm font-medium text-[var(--fg)] tracking-[-0.01em]">
                  {group.category}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isActive = selected === item;
                  const dimmed = selected !== null && !isActive;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ y: -1 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => {
                        setSelected(isActive ? null : item);
                        sfx("tick", isActive ? 0.9 : 1.12);
                      }}
                      className={`font-mono text-xs px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : dimmed
                            ? "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] opacity-50 hover:opacity-100"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {item}
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

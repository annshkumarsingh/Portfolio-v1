"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experiences } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";
import { EASE_OUT, Reveal } from "@/components/Reveal";
import { useTheme } from "@/components/ThemeProvider";

export default function Experience() {
  const { sfx } = useTheme();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleRole = (key: string) => {
    sfx("tick", collapsed[key] ? 1.08 : 0.92);
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="Experience"
          title="Systems shipped in production"
          description="Building high-throughput batch engines, caching layers, transactional workflows, and catalog infrastructure."
        />

        <div className="space-y-16 md:space-y-20">
          {experiences.map((company, companyIdx) => (
            <Reveal
              key={company.id}
              delay={companyIdx * 0.06}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pt-8 border-t border-[var(--border)]"
            >
              {/* Left rail: Company meta */}
              <div className="lg:col-span-4 space-y-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    {company.company}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                    {company.overallPeriod}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {company.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--fg)] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right column: Roles with connected timeline rail */}
              <div className="lg:col-span-8">
                <div className="relative space-y-10">
                  {company.roles.length > 1 ? (
                    <span
                      aria-hidden
                      className="hidden sm:block absolute left-[5px] top-3 bottom-3 w-px bg-[var(--border-strong)]"
                    />
                  ) : null}

                  {company.roles.map((role, roleIdx) => {
                    const roleKey = `${company.id}-${role.title}-${role.period}`;
                    const isCollapsed = Boolean(collapsed[roleKey]);

                    return (
                      <div
                        key={roleKey}
                        className={`group/role relative ${
                          company.roles.length > 1 ? "sm:pl-7" : ""
                        }`}
                      >
                        {company.roles.length > 1 ? (
                          <span
                            aria-hidden
                            className={`hidden sm:block absolute left-0 top-2 w-[11px] h-[11px] rounded-full border-2 border-[var(--bg)] transition-colors ${
                              roleIdx === 0
                                ? "bg-[var(--accent)]"
                                : "bg-[var(--border-strong)] group-hover/role:bg-[var(--accent)]"
                            }`}
                          />
                        ) : null}

                        <button
                          type="button"
                          onClick={() => toggleRole(roleKey)}
                          aria-expanded={!isCollapsed}
                          className="w-full text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 cursor-pointer group/btn"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <h4 className="text-base md:text-[17px] font-semibold text-[var(--fg)] tracking-[-0.015em] group-hover/btn:text-[var(--accent)] transition-colors">
                              {role.title}
                            </h4>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                              {role.type}
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] tabular-nums shrink-0">
                            <span>{role.period}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isCollapsed ? "-rotate-90" : "rotate-0"
                              }`}
                              aria-hidden
                            />
                          </div>
                        </button>

                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {role.summary}
                        </p>

                        <AnimatePresence initial={false}>
                          {!isCollapsed ? (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: EASE_OUT }}
                              className="overflow-hidden mt-4 space-y-3"
                            >
                              {role.highlights.map((item) => (
                                <li
                                  key={item.lead}
                                  className="pl-4 relative text-sm leading-relaxed text-[var(--fg-secondary)] before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-px before:bg-[var(--border-strong)]"
                                >
                                  <strong className="font-medium text-[var(--fg)]">
                                    {item.lead}:
                                  </strong>{" "}
                                  {item.detail}
                                  {item.metric ? (
                                    <span className="inline-block ml-2 font-mono text-[11px] text-[var(--fg)] bg-[var(--surface)] border border-[var(--border)] px-1.5 py-0.5 rounded tabular-nums align-baseline">
                                      {item.metric}
                                    </span>
                                  ) : null}
                                </li>
                              ))}
                            </motion.ul>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

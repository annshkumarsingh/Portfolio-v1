"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";
import { ProjectPreviewPanel } from "@/components/ProjectPreviewPanel";
import SectionHeader from "@/components/SectionHeader";
import { EASE_OUT, Reveal } from "@/components/Reveal";
import { SPRING_SNAPPY, SpotlightCard } from "@/components/TactilePrimitives";
import { useTheme } from "@/components/ThemeProvider";

type FilterId = "all" | "featured" | "backend-ai" | "fullstack";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "backend-ai", label: "Backend & AI" },
  { id: "fullstack", label: "Full-Stack" },
];

export default function Projects() {
  const { sfx } = useTheme();
  const [filter, setFilter] = useState<FilterId>("all");

  const visibleFeatured = projects.filter((p) => {
    if (!p.featured) return false;
    if (filter === "all" || filter === "featured") return true;
    if (filter === "backend-ai")
      return p.slug === "acolyte-living" || p.slug === "facetrack";
    return false;
  });

  const visibleAdditional = projects.filter((p) => {
    if (p.featured) return false;
    if (filter === "featured") return false;
    if (filter === "all") return true;
    if (filter === "backend-ai") return p.slug === "realtyiq";
    if (filter === "fullstack")
      return p.slug === "opencause" || p.slug === "passfgt";
    return true;
  });

  return (
    <section
      id="work"
      className="border-b border-[var(--border)] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              index="01"
              label="Selected Work"
              title="Projects & production work"
              description="Live platforms, AI pipelines, and full-stack apps with measured improvements in throughput, search space, and latency."
            />
          </div>

          {/* Segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex self-start md:self-auto p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] shrink-0 md:-mt-16"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(item.id);
                    sfx("tick", 1.04);
                  }}
                  className={`relative px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                    active
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg-secondary)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-md bg-[var(--surface)] border border-[var(--border-strong)] shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Projects */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-12 md:space-y-14">
            {visibleFeatured.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
              >
                <SpotlightCard className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Media Preview */}
                    <Link
                      href={`/projects/${project.slug}`}
                      onClick={() => sfx("pop")}
                      className={`lg:col-span-6 relative block ${
                        project.image
                          ? "aspect-[16/10] lg:aspect-auto lg:min-h-[320px]"
                          : "min-h-[300px] lg:min-h-[340px]"
                      } bg-[var(--bg-subtle)] overflow-hidden border-b lg:border-b-0 border-[var(--border)] ${
                        idx % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                      }`}
                      aria-label={`Read ${project.title} case study`}
                    >
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} application interface`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProjectPreviewPanel project={project} />
                      )}
                    </Link>

                    {/* Content */}
                    <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--fg)]">
                          <Link
                            href={`/projects/${project.slug}`}
                            onClick={() => sfx("pop")}
                            className="hover:text-[var(--accent)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm text-[var(--fg-muted)]">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {project.description}
                        </p>

                        {/* Key Metrics */}
                        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[var(--border)]">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg)] tabular-nums">
                                {metric.value}
                              </p>
                              <p className="text-[11px] text-[var(--fg-muted)] leading-snug mt-0.5">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Stack */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-6 pt-4 flex flex-wrap items-center justify-between gap-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          onClick={() => sfx("pop")}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                        >
                          Read Case Study
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>

                        <div className="flex items-center gap-4 text-xs font-mono text-[var(--fg-muted)]">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sfx("tick")}
                              className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              Code
                            </a>
                          ) : (
                            <span className="text-[11px] text-[var(--fg-muted)]">
                              Private codebase
                            </span>
                          )}
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sfx("tick")}
                              className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                            >
                              Live
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {/* Additional Archive Projects */}
        {visibleAdditional.length > 0 ? (
          <div className="mt-14 pt-10 border-t border-[var(--border)]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)] mb-6">
              Additional Projects
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleAdditional.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.05}>
                  <SpotlightCard className="h-full p-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-semibold tracking-[-0.015em] text-[var(--fg)]">
                          <Link
                            href={`/projects/${project.slug}`}
                            onClick={() => sfx("pop")}
                            className="hover:text-[var(--accent)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h4>
                        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono text-[var(--fg-muted)]">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sfx("tick")}
                            className="hover:text-[var(--fg)] transition-colors"
                          >
                            GitHub
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sfx("tick")}
                            className="inline-flex items-center gap-0.5 hover:text-[var(--fg)] transition-colors"
                          >
                            Live
                            <ArrowUpRight className="w-3 h-3" aria-hidden />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

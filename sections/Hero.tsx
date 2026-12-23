"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Command,
  FileText,
  Play,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { heroSystems, profile } from "@/data/portfolio";
import { EASE_OUT } from "@/components/Reveal";
import { useTheme } from "@/components/ThemeProvider";
import {
  Magnetic,
  ScrambleLabel,
  SPRING_SNAPPY,
  SpotlightCard,
} from "@/components/TactilePrimitives";

export default function Hero() {
  const { gridEnabled, sfx } = useTheme();
  const [activeId, setActiveId] = useState(heroSystems[0].id);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number | null>(null);
  const [pulsing, setPulsing] = useState(false);
  const timersRef = useRef<number[]>([]);

  const activeSystem =
    heroSystems.find((s) => s.id === activeId) ?? heroSystems[0];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const switchSystem = (id: string) => {
    clearTimers();
    setPulsing(false);
    setActiveNodeIndex(null);
    setActiveId(id);
    sfx("tick", 1.05);
  };

  const runPipelinePulse = () => {
    clearTimers();
    setPulsing(true);
    setActiveNodeIndex(0);
    sfx("pulse", 0.92);

    activeSystem.nodes.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setActiveNodeIndex(idx);
        sfx("tick", 0.95 + idx * 0.12);
      }, idx * 290);
      timersRef.current.push(t);
    });

    const endTimer = window.setTimeout(() => {
      setPulsing(false);
      setActiveNodeIndex(null);
      sfx("chime", 1.08);
    }, activeSystem.nodes.length * 290 + 380);
    timersRef.current.push(endTimer);
  };

  return (
    <section
      id="top"
      className="relative border-b border-[var(--border)] overflow-hidden"
    >
      {/* Architectural grid wash (toggleable via Lab / Command Palette) */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 editorial-grid transition-opacity duration-300 [mask-image:radial-gradient(ellipse_at_top_right,black_22%,transparent_72%)] ${
          gridEnabled ? "opacity-75" : "opacity-0"
        }`}
      />

      {/* Restrained accent atmosphere wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] rounded-full blur-3xl opacity-[0.07] dark:opacity-[0.09] transition-colors duration-500"
        style={{ backgroundColor: "var(--accent)" }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-14 pb-20 md:pt-22 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-7"
            >
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
              </span>
              <ScrambleLabel
                text={profile.status}
                className="font-mono text-[11px] tracking-[0.03em] text-[var(--fg-secondary)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
              className="text-[clamp(2.65rem,6.1vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[1.02] text-[var(--fg)]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
              className="mt-4 font-mono text-sm md:text-[15px] tracking-[-0.01em] text-[var(--accent)]"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT }}
              className="mt-6 max-w-xl text-base md:text-[17px] leading-[1.68] text-[var(--fg-secondary)]"
            >
              {profile.summary}
            </motion.p>

            {/* Primary & Secondary CTAs with magnetic pull */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  onClick={() => sfx("click", 1.05)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium hover:opacity-92 active:scale-[0.98] transition"
                >
                  Explore My Work
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <Link
                  href="/resume"
                  onClick={() => sfx("click", 1.0)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] text-sm font-medium hover:bg-[var(--surface-hover)] hover:border-[var(--accent-border)] active:scale-[0.98] transition"
                >
                  <FileText
                    className="w-4 h-4 text-[var(--fg-muted)]"
                    aria-hidden
                  />
                  Download Resume
                </Link>
              </Magnetic>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-command-palette"))
                }
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                <Command className="w-3 h-3" aria-hidden />
                <span>K Palette</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28, ease: EASE_OUT }}
              className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[var(--fg-muted)]"
            >
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx("tick")}
                className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                github/annshkumarsingh
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx("tick")}
                className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                linkedin/in/annshkumarsingh
              </a>
            </motion.div>
          </div>

          {/* Right: Interactive Production Systems Pipeline Simulator */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
            className="lg:col-span-5 lg:mt-3"
          >
            <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
              {/* Header */}
              <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                  Production Systems
                </span>
                <button
                  type="button"
                  onClick={runPipelinePulse}
                  disabled={pulsing}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-[10px] font-medium text-[var(--accent)] hover:opacity-90 active:scale-[0.96] transition disabled:opacity-60 cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current" aria-hidden />
                  {pulsing ? "Tracing..." : "Pulse Flow"}
                </button>
              </div>

              {/* System Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Selected production system architectures"
                className="grid grid-cols-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]"
              >
                {heroSystems.map((sys) => {
                  const isActive = sys.id === activeId;
                  return (
                    <button
                      key={sys.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => switchSystem(sys.id)}
                      className={`relative px-2 py-2.5 text-[11px] font-mono leading-tight text-center transition-colors cursor-pointer ${
                        isActive
                          ? "text-[var(--fg)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg-secondary)]"
                      }`}
                    >
                      {sys.tab.split(" ").slice(0, 2).join(" ")}
                      {isActive ? (
                        <motion.span
                          layoutId="hero-system-tab"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--accent)]"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Active Architecture Flow */}
              <div className="p-5 min-h-[282px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSystem.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="space-y-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                        {activeSystem.context}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] tabular-nums">
                          {activeSystem.metric}
                        </span>
                        <span className="text-xs text-[var(--fg-secondary)] leading-snug">
                          {activeSystem.metricLabel}
                        </span>
                      </div>
                    </div>

                    {/* Interactive vertical flow schematic */}
                    <ol className="relative space-y-2.5 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-strong)]">
                      {activeSystem.nodes.map((node, i) => {
                        const isLit = activeNodeIndex === i;
                        const isPassed =
                          activeNodeIndex !== null && i < activeNodeIndex;
                        return (
                          <motion.li
                            key={node.label}
                            animate={{
                              x: isLit ? 4 : 0,
                              scale: isLit ? 1.015 : 1,
                            }}
                            transition={SPRING_SNAPPY}
                            onClick={() => {
                              setActiveNodeIndex(isLit ? null : i);
                              sfx("tick", 0.95 + i * 0.1);
                            }}
                            className={`relative flex items-center justify-between gap-3 py-1.5 px-3 rounded-md border transition-colors cursor-pointer select-none ${
                              isLit
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : isPassed
                                  ? "border-[var(--accent-border)] bg-[var(--bg-subtle)]"
                                  : "border-[var(--border)] bg-[var(--bg-subtle)]/70 hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`absolute -left-[15px] w-2 h-2 rounded-full border border-[var(--bg)] transition-colors ${
                                isLit || isPassed || i === activeSystem.nodes.length - 1
                                  ? "bg-[var(--accent)]"
                                  : "bg-[var(--border-strong)]"
                              }`}
                            />
                            <span className="text-xs font-medium text-[var(--fg)]">
                              {node.label}
                            </span>
                            <span
                              className={`font-mono text-[10px] uppercase tracking-wider ${
                                isLit
                                  ? "text-[var(--accent)]"
                                  : "text-[var(--fg-muted)]"
                              }`}
                            >
                              {isLit ? "ACTIVE" : node.meta}
                            </span>
                          </motion.li>
                        );
                      })}
                    </ol>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                    Click nodes or pulse flow
                  </span>
                  <a
                    href="#experience"
                    onClick={() => sfx("tick")}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                  >
                    Experience
                    <ArrowRight className="w-3 h-3" aria-hidden />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

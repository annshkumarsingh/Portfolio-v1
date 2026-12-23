"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Grid,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { ACCENT_OPTIONS, useTheme } from "@/components/ThemeProvider";
import { Reveal } from "@/components/Reveal";
import { SPRING_SNAPPY, SpotlightCard } from "@/components/TactilePrimitives";

const KEYCAPS = [
  { key: "1", label: "SQL", pitch: 0.78 },
  { key: "2", label: "PG", pitch: 0.88 },
  { key: "3", label: "RDS", pitch: 0.98 },
  { key: "4", label: "GQL", pitch: 1.08 },
  { key: "5", label: "API", pitch: 1.18 },
  { key: "6", label: "TS", pitch: 1.32 },
  { key: "7", label: "WS", pitch: 1.48 },
  { key: "8", label: "TX", pitch: 1.66 },
];

export default function Playground() {
  const {
    accent,
    soundEnabled,
    gridEnabled,
    setAccent,
    toggleSound,
    toggleGrid,
    sfx,
  } = useTheme();

  // --- Widget 1: Redis Cache Latency Comparator (real NextHumans numbers) ---
  const [hitRatio, setHitRatio] = useState(80);
  const [racing, setRacing] = useState(false);
  const [raceRunId, setRaceRunId] = useState(0);
  const raceTimerRef = useRef<number | null>(null);

  const coldMs = 3780;
  const hotMs = 868;
  const blendedMs = Math.round(
    (hitRatio / 100) * hotMs + ((100 - hitRatio) / 100) * coldMs
  );
  const blendedReduction = Math.round(((coldMs - blendedMs) / coldMs) * 100);

  const fireRace = () => {
    if (raceTimerRef.current) window.clearTimeout(raceTimerRef.current);
    sfx("pulse", 1.1);
    setRacing(true);
    setRaceRunId((n) => n + 1);
    raceTimerRef.current = window.setTimeout(() => {
      setRacing(false);
      sfx("tick", 1.25);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (raceTimerRef.current) window.clearTimeout(raceTimerRef.current);
    };
  }, []);

  // --- Widget 2: FaceTrack Frame Sampling Throttle (illustrative slider + real baseline) ---
  const [intervalSec, setIntervalSec] = useState(2.0);
  const framesPerMin = Math.round(60 / intervalSec);
  const continuousFramesPerMin = 60 * 4; // 4 fps reference for visualization scale
  const loadPct = Math.min(100, Math.round((framesPerMin / continuousFramesPerMin) * 100));
  const pulseTickRef = useRef<number | null>(null);
  const [pulseFrame, setPulseFrame] = useState(0);

  useEffect(() => {
    if (pulseTickRef.current) window.clearInterval(pulseTickRef.current);
    const ms = Math.max(220, Math.min(1800, intervalSec * 360));
    pulseTickRef.current = window.setInterval(() => {
      setPulseFrame((p) => (p + 1) % 12);
    }, ms);
    return () => {
      if (pulseTickRef.current) window.clearInterval(pulseTickRef.current);
    };
  }, [intervalSec]);

  // --- Widget 3: Tactile Mechanical Switch Pad ---
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyCount, setKeyCount] = useState(0);
  const [recentKeys, setRecentKeys] = useState<string[]>([]);
  const pressTimeoutRef = useRef<number | null>(null);

  const triggerKey = useCallback(
    (cap: (typeof KEYCAPS)[number]) => {
      setPressedKey(cap.key);
      setKeyCount((c) => c + 1);
      setRecentKeys((prev) => [cap.label, ...prev].slice(0, 5));
      sfx("thock", cap.pitch);
      if (pressTimeoutRef.current) window.clearTimeout(pressTimeoutRef.current);
      pressTimeoutRef.current = window.setTimeout(() => {
        setPressedKey(null);
      }, 130);
    },
    [sfx]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const match = KEYCAPS.find((k) => k.key === e.key);
      if (match && !e.metaKey && !e.ctrlKey && !e.altKey) {
        triggerKey(match);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerKey]);

  useEffect(() => {
    return () => {
      if (pressTimeoutRef.current) window.clearTimeout(pressTimeoutRef.current);
    };
  }, []);

  return (
    <section
      id="lab"
      className="border-b border-[var(--border)] py-20 md:py-28 scroll-mt-16 bg-[var(--bg-subtle)]/40"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Systems Lab"
          title="Interactive demos & tactile controls"
          description="Simplified demos of the caching and sampling tradeoffs from my work, plus a few theme and sound controls."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Redis Cache Latency Race */}
          <Reveal className="lg:col-span-6">
            <SpotlightCard className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                    01 · Cache Race
                  </span>
                  <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                    NextHumans baseline
                  </span>
                </div>

                <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--fg)]">
                  DB Template vs. Redis Cached Path
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  Proportional replay of the measured latency drop from{" "}
                  <span className="font-mono text-[var(--fg)]">3.78s</span> to{" "}
                  <span className="font-mono text-[var(--fg)]">868ms</span>.
                </p>

                {/* Bars */}
                <div className="mt-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-[var(--fg-muted)]">Cold DB Read</span>
                      <span className="text-[var(--fg-secondary)] tabular-nums">
                        3,780 ms
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] overflow-hidden">
                      <motion.div
                        key={`cold-${raceRunId}`}
                        initial={{ width: raceRunId === 0 ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: raceRunId === 0 ? 0 : 1.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-[var(--border-strong)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-[var(--fg)]">Redis Cache Hit</span>
                      <span className="text-[var(--accent)] tabular-nums font-medium">
                        868 ms
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] overflow-hidden">
                      <motion.div
                        key={`hot-${raceRunId}`}
                        initial={{ width: raceRunId === 0 ? "23%" : "0%" }}
                        animate={{ width: "23%" }}
                        transition={{
                          duration: raceRunId === 0 ? 0 : 0.34,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-[var(--accent)]"
                      />
                    </div>
                  </div>
                </div>

                {/* Hit ratio slider */}
                <div className="mt-6 pt-4 border-t border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <label htmlFor="cache-hit-slider" className="text-[var(--fg-muted)]">
                      Simulated hit ratio
                    </label>
                    <span className="text-[var(--fg)] tabular-nums">
                      {hitRatio}% → avg {blendedMs.toLocaleString("en-US")} ms
                      {blendedReduction > 0 ? (
                        <span className="text-[var(--accent)]">
                          {" "}
                          (−{blendedReduction}%)
                        </span>
                      ) : null}
                    </span>
                  </div>
                  <input
                    id="cache-hit-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={hitRatio}
                    onChange={(e) => {
                      setHitRatio(Number(e.target.value));
                      sfx("tick", 0.85 + Number(e.target.value) / 250);
                    }}
                    className="tactile-range w-full"
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={fireRace}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--fg)] text-[var(--bg)] text-xs font-medium hover:opacity-90 active:scale-[0.97] transition cursor-pointer"
                >
                  {racing ? (
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  {racing ? "Racing..." : "Fire Request"}
                </button>
                <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                  ~77% measured drop
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: FaceTrack Frame Sampling Throttle */}
          <Reveal delay={0.05} className="lg:col-span-6">
            <SpotlightCard className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                    02 · Sampling Throttle
                  </span>
                  <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                    FaceTrack model
                  </span>
                </div>

                <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--fg)]">
                  Interval-Based Frame Processing
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  Drag to feel how cadence reduces queued inference work. Verified
                  setting:{" "}
                  <span className="font-mono text-[var(--fg)]">1 frame / 2s</span>{" "}
                  (<span className="font-mono text-[var(--fg)]">1.2s → 0.7s</span>).
                </p>

                {/* Live pulse timeline */}
                <div className="mt-6 grid grid-cols-12 gap-1.5" aria-hidden>
                  {Array.from({ length: 12 }).map((_, i) => {
                    const isActive = i === pulseFrame;
                    const isNear = (pulseFrame - i + 12) % 12 === 1;
                    return (
                      <motion.div
                        key={i}
                        animate={{
                          scaleY: isActive ? 1.35 : isNear ? 1.1 : 1,
                          opacity: isActive ? 1 : isNear ? 0.65 : 0.35,
                        }}
                        transition={SPRING_SNAPPY}
                        className={`h-9 rounded-sm border transition-colors ${
                          isActive
                            ? "bg-[var(--accent)] border-[var(--accent)]"
                            : "bg-[var(--bg-subtle)] border-[var(--border)]"
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <label htmlFor="sampling-slider" className="text-[var(--fg-muted)]">
                      Sampling interval
                    </label>
                    <span className="text-[var(--fg)] tabular-nums">
                      1 frame / {intervalSec.toFixed(2)}s
                    </span>
                  </div>
                  <input
                    id="sampling-slider"
                    type="range"
                    min={0.25}
                    max={4}
                    step={0.25}
                    value={intervalSec}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setIntervalSec(next);
                      sfx("tick", 1.3 - next * 0.12);
                    }}
                    className="tactile-range w-full"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[var(--fg-secondary)] tabular-nums">
                  {framesPerMin} frames / min · {loadPct}% relative load
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIntervalSec(2.0);
                    sfx("pop", 1.05);
                  }}
                  className={`px-2.5 py-1 rounded border text-[10px] transition-colors cursor-pointer ${
                    intervalSec === 2.0
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  Snap to 2.0s
                </button>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 3: Tactile Switch Pad + Theme Console */}
          <Reveal delay={0.1} className="lg:col-span-12">
            <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Mechanical Keycap Fidget Pad */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                        03 · Switch Pad
                      </span>
                      <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                        Click or press keys 1–8
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                      {keyCount} presses
                      {recentKeys.length > 0 ? ` · ${recentKeys.join(" ")}` : ""}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {KEYCAPS.map((cap) => {
                      const active = pressedKey === cap.key;
                      return (
                        <motion.button
                          key={cap.key}
                          type="button"
                          whileTap={{ y: 3, scale: 0.96 }}
                          animate={active ? { y: 3, scale: 0.96 } : { y: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 600, damping: 28 }}
                          onClick={() => triggerKey(cap)}
                          className={`relative h-14 rounded-lg border flex flex-col items-center justify-center gap-1 select-none cursor-pointer transition-colors ${
                            active
                              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] shadow-inner"
                              : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--fg)] shadow-[0_3px_0_0_var(--border)] hover:border-[var(--accent-border)]"
                          }`}
                        >
                          <span className="font-mono text-[10px] text-[var(--fg-muted)] leading-none">
                            {cap.key}
                          </span>
                          <span className="font-mono text-xs font-medium leading-none">
                            {cap.label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Live Site Controls */}
                <div className="lg:col-span-5 lg:border-l lg:border-[var(--border)] lg:pl-8 space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)] flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-[var(--accent)]" />
                    Site Controls
                  </span>

                  {/* Accent swatches */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-[var(--fg-secondary)]">
                      Accent hue
                    </span>
                    <div className="flex items-center gap-2">
                      {ACCENT_OPTIONS.map((opt) => {
                        const isCurrent = accent === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAccent(opt.id)}
                            aria-label={`Set accent color to ${opt.label}`}
                            title={opt.label}
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform cursor-pointer hover:scale-110 ${
                              isCurrent ? "ring-2 ring-[var(--fg)] ring-offset-2 ring-offset-[var(--surface)]" : ""
                            }`}
                            style={{ backgroundColor: opt.swatch }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Sound & Grid toggles */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={toggleSound}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-mono transition-colors cursor-pointer ${
                        soundEnabled
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                      Audio {soundEnabled ? "On" : "Off"}
                    </button>

                    <button
                      type="button"
                      onClick={toggleGrid}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-mono transition-colors cursor-pointer ${
                        gridEnabled
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                      }`}
                    >
                      <Grid className="w-3.5 h-3.5" />
                      Grid {gridEnabled ? "On" : "Off"}
                    </button>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

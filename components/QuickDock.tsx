"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Command, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { ACCENT_OPTIONS, useTheme } from "@/components/ThemeProvider";
import { SPRING_SNAPPY } from "@/components/TactilePrimitives";

export function QuickDock() {
  const {
    theme,
    accent,
    soundEnabled,
    mounted,
    toggleTheme,
    cycleAccent,
    toggleSound,
    sfx,
  } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentSwatch =
    ACCENT_OPTIONS.find((a) => a.id === accent)?.swatch ?? "#10b981";

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          aria-label="Quick controls dock"
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={SPRING_SNAPPY}
          className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 p-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 backdrop-blur-md shadow-xl"
        >
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
            aria-label="Open command palette"
          >
            <Command className="w-3.5 h-3.5 text-[var(--fg-muted)]" />
            <span>K</span>
          </button>

          <span className="h-4 w-px bg-[var(--border)]" aria-hidden />

          <button
            type="button"
            onClick={cycleAccent}
            title={`Accent: ${accent} (click to cycle)`}
            aria-label={`Cycle accent color (current: ${accent})`}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            <span
              className="w-3.5 h-3.5 rounded-full ring-2 ring-[var(--bg)] shadow-sm transition-colors duration-200"
              style={{ backgroundColor: currentSwatch }}
            />
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? "Mute tactile audio" : "Enable tactile audio"}
            aria-label={
              soundEnabled ? "Mute tactile audio" : "Enable tactile audio"
            }
            className={`w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[var(--surface-hover)] transition-colors cursor-pointer ${
              soundEnabled ? "text-[var(--accent)]" : "text-[var(--fg-secondary)]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                : "Toggle theme"
            }
            aria-label={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                : "Toggle theme"
            }
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>

          <span className="h-4 w-px bg-[var(--border)]" aria-hidden />

          <button
            type="button"
            onClick={() => {
              sfx("pop", 1.1);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Scroll to top"
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

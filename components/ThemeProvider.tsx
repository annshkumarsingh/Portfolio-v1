"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";
import { playSound, type SoundKind } from "@/lib/sound";

export type Theme = "dark" | "light";
export type Accent = "emerald" | "cyan" | "amber" | "violet";

export const ACCENT_OPTIONS: { id: Accent; label: string; swatch: string }[] = [
  { id: "emerald", label: "Emerald", swatch: "#10b981" },
  { id: "cyan", label: "Cyan", swatch: "#22d3ee" },
  { id: "amber", label: "Amber", swatch: "#fbbf24" },
  { id: "violet", label: "Violet", swatch: "#a78bfa" },
];

interface ThemeContextValue {
  theme: Theme;
  accent: Accent;
  soundEnabled: boolean;
  gridEnabled: boolean;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setAccent: (accent: Accent) => void;
  cycleAccent: () => void;
  toggleSound: () => void;
  toggleGrid: () => void;
  sfx: (kind?: SoundKind, pitch?: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();
let soundState = false;
let gridState = true;

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getAccentSnapshot(): Accent {
  if (typeof document === "undefined") return "emerald";
  const attr = document.documentElement.getAttribute("data-accent");
  if (attr === "cyan" || attr === "amber" || attr === "violet" || attr === "emerald") {
    return attr;
  }
  return "emerald";
}

function getSoundSnapshot() {
  return soundState;
}

function getGridSnapshot() {
  return gridState;
}

function getMountedSnapshot() {
  return true;
}

function getServerMountedSnapshot() {
  return false;
}

function applyDomTheme(next: Theme) {
  const root = document.documentElement;
  if (next === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Ignore storage errors
  }
  notify();
}

function applyDomAccent(next: Accent) {
  document.documentElement.setAttribute("data-accent", next);
  try {
    localStorage.setItem("accent", next);
  } catch {
    // Ignore storage errors
  }
  notify();
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "dark" as Theme);
  const accent = useSyncExternalStore(subscribe, getAccentSnapshot, () => "emerald" as Accent);
  const soundEnabled = useSyncExternalStore(subscribe, getSoundSnapshot, () => false);
  const gridEnabled = useSyncExternalStore(subscribe, getGridSnapshot, () => true);
  const mounted = useSyncExternalStore(
    subscribe,
    getMountedSnapshot,
    getServerMountedSnapshot
  );

  const sfx = useCallback((kind: SoundKind = "click", pitch = 1) => {
    if (soundState) {
      playSound(kind, pitch);
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyDomTheme(next);
    if (soundState) playSound("pop", next === "dark" ? 0.92 : 1.08);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";
    applyDomTheme(next);
    if (soundState) playSound("pop", next === "dark" ? 0.92 : 1.08);
  }, []);

  const setAccent = useCallback((next: Accent) => {
    applyDomAccent(next);
    if (soundState) {
      const idx = ACCENT_OPTIONS.findIndex((o) => o.id === next);
      playSound("tick", 0.9 + idx * 0.1);
    }
  }, []);

  const cycleAccent = useCallback(() => {
    const current = getAccentSnapshot();
    const idx = ACCENT_OPTIONS.findIndex((o) => o.id === current);
    const next = ACCENT_OPTIONS[(idx + 1) % ACCENT_OPTIONS.length].id;
    applyDomAccent(next);
    if (soundState) playSound("tick", 0.95 + ((idx + 1) % 4) * 0.08);
  }, []);

  const toggleSound = useCallback(() => {
    soundState = !soundState;
    if (soundState) {
      playSound("chime");
    }
    notify();
  }, []);

  const toggleGrid = useCallback(() => {
    gridState = !gridState;
    if (soundState) playSound("tick", gridState ? 1.15 : 0.85);
    notify();
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        accent,
        soundEnabled,
        gridEnabled,
        mounted,
        toggleTheme,
        setTheme,
        setAccent,
        cycleAccent,
        toggleSound,
        toggleGrid,
        sfx,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}

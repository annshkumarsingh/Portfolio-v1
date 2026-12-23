"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Grid,
  Hash,
  Moon,
  Palette,
  Search,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { ACCENT_OPTIONS, useTheme } from "@/components/ThemeProvider";
import { SPRING_SNAPPY } from "@/components/TactilePrimitives";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    theme,
    accent,
    soundEnabled,
    gridEnabled,
    toggleTheme,
    cycleAccent,
    toggleSound,
    toggleGrid,
    sfx,
  } = useTheme();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const goToHash = (hash: string) => {
      closePalette();
      sfx("click", 1.05);
      if (window.location.pathname !== "/") {
        router.push(`/${hash}`);
      } else {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    };

    const items: CommandItem[] = [
      {
        id: "nav-work",
        group: "Navigate",
        label: "Selected Work",
        hint: "#work",
        icon: <Hash className="w-3.5 h-3.5" />,
        action: () => goToHash("#work"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience",
        hint: "#experience",
        icon: <Hash className="w-3.5 h-3.5" />,
        action: () => goToHash("#experience"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Technical Expertise",
        hint: "#skills",
        icon: <Hash className="w-3.5 h-3.5" />,
        action: () => goToHash("#skills"),
      },
      {
        id: "nav-lab",
        group: "Navigate",
        label: "Interactive Systems Lab",
        hint: "#lab",
        keywords: "playground fidget simulator redis facetrack switches",
        icon: <Sparkles className="w-3.5 h-3.5" />,
        action: () => goToHash("#lab"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About Me",
        hint: "#about",
        icon: <Hash className="w-3.5 h-3.5" />,
        action: () => goToHash("#about"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact",
        hint: "#contact",
        icon: <Hash className="w-3.5 h-3.5" />,
        action: () => goToHash("#contact"),
      },
      {
        id: "nav-resume",
        group: "Navigate",
        label: "Open Printable Resume",
        hint: "/resume",
        keywords: "cv pdf download",
        icon: <FileText className="w-3.5 h-3.5" />,
        action: () => {
          closePalette();
          sfx("pop");
          router.push("/resume");
        },
      },
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        group: "Case Studies",
        label: p.title,
        hint: p.subtitle,
        keywords: p.techStack.join(" "),
        icon: <FolderGit2 className="w-3.5 h-3.5" />,
        action: () => {
          closePalette();
          sfx("pop", 1.04);
          router.push(`/projects/${p.slug}`);
        },
      })),
      {
        id: "pref-theme",
        group: "Controls",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "T",
        keywords: "mode color appearance",
        icon:
          theme === "dark" ? (
            <Sun className="w-3.5 h-3.5" />
          ) : (
            <Moon className="w-3.5 h-3.5" />
          ),
        action: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "pref-accent",
        group: "Controls",
        label: `Cycle Accent Color (${ACCENT_OPTIONS.find((a) => a.id === accent)?.label ?? "Emerald"})`,
        hint: "Palette",
        keywords: "emerald cyan amber violet color theme",
        icon: <Palette className="w-3.5 h-3.5" />,
        action: () => {
          cycleAccent();
        },
      },
      {
        id: "pref-sound",
        group: "Controls",
        label: soundEnabled ? "Mute Tactile Audio" : "Enable Tactile Audio",
        hint: soundEnabled ? "ON" : "OFF",
        keywords: "sound clicks sfx mechanical keyboard",
        icon: soundEnabled ? (
          <Volume2 className="w-3.5 h-3.5" />
        ) : (
          <VolumeX className="w-3.5 h-3.5" />
        ),
        action: () => {
          toggleSound();
        },
      },
      {
        id: "pref-grid",
        group: "Controls",
        label: gridEnabled ? "Hide Background Grid" : "Show Background Grid",
        hint: gridEnabled ? "ON" : "OFF",
        keywords: "grid pattern blueprint",
        icon: <Grid className="w-3.5 h-3.5" />,
        action: () => {
          toggleGrid();
        },
      },
      {
        id: "action-email",
        group: "Actions",
        label: `Copy Email (${profile.email})`,
        hint: "Clipboard",
        keywords: "mail contact",
        icon: <Copy className="w-3.5 h-3.5" />,
        action: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          sfx("chime");
          closePalette();
        },
      },
      {
        id: "ext-github",
        group: "Links",
        label: "GitHub Profile",
        hint: "External",
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        action: () => {
          closePalette();
          window.open(profile.socials.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "ext-linkedin",
        group: "Links",
        label: "LinkedIn Profile",
        hint: "External",
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        action: () => {
          closePalette();
          window.open(profile.socials.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "ext-leetcode",
        group: "Links",
        label: "LeetCode Profile",
        hint: "External",
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        action: () => {
          closePalette();
          window.open(profile.socials.leetcode, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return items;
  }, [
    theme,
    accent,
    soundEnabled,
    gridEnabled,
    toggleTheme,
    cycleAccent,
    toggleSound,
    toggleGrid,
    sfx,
    router,
    closePalette,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? "").toLowerCase().includes(q) ||
        (item.keywords ?? "").toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Global keyboard trigger + custom event trigger from navbar/dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) {
            setQuery("");
            setActiveIndex(0);
          }
          sfx("pop", next ? 1.06 : 0.9);
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        sfx("click", 0.9);
        closePalette();
      }
    };

    const onOpenEvent = () => {
      setOpen(true);
      sfx("pop", 1.06);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, [open, sfx, closePalette]);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
      return () => {
        cancelAnimationFrame(id);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const clampedIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
        sfx("tick", 0.95);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        sfx("tick", 1.05);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[clampedIndex]?.action();
    }
  };

  // Group results cleanly for rendering
  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] sm:pt-[15vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => {
              sfx("click", 0.9);
              closePalette();
            }}
            className="fixed inset-0 bg-black/55 backdrop-blur-[3px]"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={SPRING_SNAPPY}
            className="relative w-full max-w-lg rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl overflow-hidden"
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--fg-muted)] shrink-0" aria-hidden />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                  sfx("tick", 0.95 + Math.random() * 0.12);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, project, or setting..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 font-mono text-[10px] rounded border border-[var(--border)] text-[var(--fg-muted)] bg-[var(--bg-subtle)]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <p className="py-10 text-center font-mono text-xs text-[var(--fg-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group}>
                    <p className="px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      {group}
                    </p>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIndex }) => {
                        const isSelected = flatIndex === clampedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[var(--accent-soft)] text-[var(--fg)]"
                                : "text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`shrink-0 ${
                                  isSelected
                                    ? "text-[var(--accent)]"
                                    : "text-[var(--fg-muted)]"
                                }`}
                              >
                                {item.icon}
                              </span>
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            {item.hint ? (
                              <span className="font-mono text-[10px] text-[var(--fg-muted)] shrink-0 truncate max-w-[140px]">
                                {item.hint}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between font-mono text-[10px] text-[var(--fg-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Run</span>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden
                />
                {soundEnabled ? "Audio On" : "Audio Off"}
              </span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

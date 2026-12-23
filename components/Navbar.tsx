"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Command,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { EASE_OUT } from "@/components/Reveal";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Lab", href: "/#lab" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { theme, soundEnabled, toggleTheme, toggleSound, sfx, mounted } =
    useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]"
          : "bg-[var(--bg)]/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={() => sfx("click", 1.05)}
          className="inline-flex items-center gap-2.5 group shrink-0"
          aria-label={`${profile.name}, Home`}
        >
          <span className="font-mono text-xs font-medium tracking-wider px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] transition-colors">
            {profile.monogram}
          </span>
          <span className="hidden lg:inline text-sm font-medium tracking-[-0.015em] text-[var(--fg)]">
            {profile.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => sfx("tick", 1.0)}
              className="px-2.5 py-1.5 text-[13px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors rounded-md hover:bg-[var(--surface)]"
            >
              {item.label}
            </Link>
          ))}

          <span className="mx-2 h-4 w-px bg-[var(--border)]" aria-hidden />

          <Link
            href="/resume"
            onClick={() => sfx("click", 1.05)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[13px] font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors rounded-md"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
          </Link>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette"
            className="ml-1 inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3" aria-hidden />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? "Mute tactile audio" : "Enable tactile audio"}
            aria-label={
              soundEnabled ? "Mute tactile audio" : "Enable tactile audio"
            }
            className={`ml-1 w-8 h-8 inline-flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
              soundEnabled
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} theme`
                : "Toggle theme"
            }
            className="ml-1 w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" aria-hidden />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden />
              )
            ) : (
              <span className="w-3.5 h-3.5" aria-hidden />
            )}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              soundEnabled ? "Mute tactile audio" : "Enable tactile audio"
            }
            className={`w-9 h-9 inline-flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
              soundEnabled
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} theme`
                : "Toggle theme"
            }
            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden />
              ) : (
                <Moon className="w-4 h-4" aria-hidden />
              )
            ) : (
              <span className="w-4 h-4" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sfx("click");
              setOpenPath((prev) => (prev === pathname ? null : pathname));
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden />
            ) : (
              <Menu className="w-4 h-4" aria-hidden />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="md:hidden overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    sfx("tick");
                    setOpenPath(null);
                  }}
                  className="py-2.5 px-2 text-base font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] border-b border-[var(--border)]/60 last:border-b-0 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/resume"
                onClick={() => {
                  sfx("click");
                  setOpenPath(null);
                }}
                className="mt-3 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium"
              >
                Resume
                <ArrowUpRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--fg)]">
            {profile.name}
          </p>
          <p className="font-mono text-xs text-[var(--fg-muted)]">
            © {new Date().getFullYear()} · {profile.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[var(--fg-secondary)]">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profile.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            LeetCode
          </a>
          <Link
            href="/resume"
            className="hover:text-[var(--fg)] transition-colors"
          >
            Resume
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
          >
            Top
            <ArrowUp className="w-3 h-3" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

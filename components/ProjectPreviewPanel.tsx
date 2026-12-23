import { Globe } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectPreviewPanelProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

/**
 * Honest architectural preview card for live production systems
 * that do not have a static screenshot committed yet.
 */
export function ProjectPreviewPanel({
  project,
  compact = false,
}: ProjectPreviewPanelProps) {
  const modules = project.previewModules ?? [];

  return (
    <div
      className={`w-full h-full flex flex-col justify-between bg-[var(--bg-subtle)] editorial-dots ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      {/* Top browser-like bar (clean, minimal, no fake buttons) */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--fg-secondary)]">
          <Globe className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden />
          <span>{project.domainLabel ?? project.title}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
          Live Production
        </span>
      </div>

      {/* System modules list */}
      <div className="my-5 space-y-2">
        {modules.map((mod, idx) => (
          <div
            key={mod.label}
            className="flex items-center justify-between gap-3 px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--surface)]/95"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[10px] text-[var(--accent)] tabular-nums">
                0{idx + 1}
              </span>
              <span className="text-xs font-medium text-[var(--fg)] truncate">
                {mod.label}
              </span>
            </div>
            <span className="font-mono text-[10px] text-[var(--fg-muted)] shrink-0">
              {mod.meta}
            </span>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--fg-muted)]">
        <span>Public platform + internal ops architecture</span>
        <span className="tabular-nums">{modules.length} core modules</span>
      </div>
    </div>
  );
}

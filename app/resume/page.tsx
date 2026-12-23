import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role}`,
};

export default function ResumePage() {
  return (
    <main className="py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Screen-only toolbar */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden />
            Back to Portfolio
          </Link>

          <PrintResumeButton />
        </div>

        {/* ATS-friendly printable resume sheet */}
        <article className="print-sheet rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 md:p-12 space-y-7 text-[var(--fg)]">
          {/* Header */}
          <header className="text-center pb-5 border-b border-[var(--border)]">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
              {profile.name}
            </h1>
            <p className="mt-2 text-xs sm:text-[13px] font-mono text-[var(--fg-secondary)] flex flex-wrap justify-center gap-x-2.5 gap-y-1">
              <span>{profile.phone}</span>
              <span aria-hidden>|</span>
              <a
                href={`mailto:${profile.email}`}
                className="hover:underline"
              >
                {profile.email}
              </a>
              <span aria-hidden>|</span>
              <a href={profile.website} className="hover:underline">
                annshkumarsingh.vercel.app
              </a>
            </p>
            <p className="mt-1 text-xs font-mono text-[var(--fg-muted)] flex flex-wrap justify-center gap-x-2.5 gap-y-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--fg)] hover:underline"
              >
                github.com/annshkumarsingh
              </a>
              <span aria-hidden>|</span>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--fg)] hover:underline"
              >
                linkedin.com/in/annshkumarsingh
              </a>
              <span aria-hidden>|</span>
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--fg)] hover:underline"
              >
                leetcode.com/u/annshkumarsingh
              </a>
            </p>
          </header>

          {/* Summary */}
          <section>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] pb-1.5 border-b border-[var(--border)] mb-2.5">
              Summary
            </h2>
            <p className="text-[13px] leading-relaxed text-[var(--fg-secondary)]">
              {profile.extendedSummary}
            </p>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] pb-1.5 border-b border-[var(--border)] mb-3">
              Work Experience
            </h2>
            <div className="space-y-5">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-sm font-semibold">{exp.company}</h3>
                    <span className="font-mono text-xs text-[var(--fg-muted)] tabular-nums">
                      {exp.overallPeriod}
                    </span>
                  </div>
                  <p className="text-xs italic text-[var(--fg-muted)] -mt-1.5">
                    Tech Stack: {exp.stack.join(", ")}
                  </p>

                  <div className="space-y-3">
                    {exp.roles.map((role) => (
                      <div key={`${role.title}-${role.period}`}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <p className="text-[13px] font-semibold text-[var(--fg)]">
                            {role.title} ({role.type})
                          </p>
                          <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                            {role.period}
                          </span>
                        </div>
                        <ul className="mt-1.5 space-y-1 list-disc pl-5 text-[12.5px] leading-relaxed text-[var(--fg-secondary)]">
                          {role.highlights.map((h) => (
                            <li key={h.lead}>
                              <strong className="font-medium text-[var(--fg)]">
                                {h.lead}:
                              </strong>{" "}
                              {h.detail}
                              {h.metric ? ` (${h.metric})` : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] pb-1.5 border-b border-[var(--border)] mb-2.5">
              Technical Skills
            </h2>
            <div className="space-y-1 text-[12.5px] text-[var(--fg-secondary)]">
              {skillGroups.map((group) => (
                <p key={group.category}>
                  <strong className="font-semibold text-[var(--fg)]">
                    {group.category}:
                  </strong>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] pb-1.5 border-b border-[var(--border)] mb-3">
              Projects
            </h2>
            <div className="space-y-3">
              {projects
                .filter((p) => p.slug === "opencause" || p.slug === "facetrack")
                .map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[13px] font-semibold text-[var(--fg)]">
                      {project.title} - {project.subtitle}{" "}
                      <span className="font-normal text-[var(--fg-muted)]">
                        ({project.techStack.join(", ")})
                      </span>
                    </p>
                    <div className="font-mono text-[11px] text-[var(--fg-muted)] flex gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[var(--fg)] underline-offset-2 hover:underline"
                        >
                          Live
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[var(--fg)] underline-offset-2 hover:underline"
                        >
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <ul className="mt-1 space-y-1 list-disc pl-5 text-[12.5px] leading-relaxed text-[var(--fg-secondary)]">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] pb-1.5 border-b border-[var(--border)] mb-2.5">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.institution} className="space-y-0.5 text-[12.5px]">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <p className="font-semibold text-[var(--fg)]">
                    {edu.institution} - {edu.degree}
                  </p>
                  <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="text-[var(--fg-secondary)]">
                  {edu.details.join(" | ")}
                </p>
              </div>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}


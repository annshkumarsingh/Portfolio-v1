import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";
import { ProjectPreviewPanel } from "@/components/ProjectPreviewPanel";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Case Study`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${project.subtitle}`,
      description: project.description,
      ...(project.image
        ? { images: [{ url: project.image, alt: `${project.title} interface` }] }
        : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="py-12 md:py-20">
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden />
          Back to Selected Work
        </Link>

        {/* Header */}
        <header className="pb-10 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              {project.category}
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden>
              ·
            </span>
            <span className="font-mono text-[11px] text-[var(--fg-muted)]">
              Case Study
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[var(--fg)]">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-[var(--fg-muted)]">
            {project.subtitle}
          </p>

          <p className="mt-6 text-base md:text-[17px] leading-[1.7] text-[var(--fg-secondary)] max-w-2xl">
            {project.longDescription}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Visit Live App
                <ArrowUpRight className="w-4 h-4" aria-hidden />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] text-sm font-medium hover:bg-[var(--surface-hover)] transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[var(--fg-muted)]" />
                View Source
              </a>
            ) : (
              <span className="inline-flex items-center px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-xs text-[var(--fg-muted)]">
                Internal codebase kept private
              </span>
            )}
          </div>
        </header>

        {/* Metrics Band */}
        <section
          aria-label="Project metrics"
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-[var(--border)]"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        {/* Real UI Screenshot or Honest Architecture Preview */}
        <section className="my-12">
          {project.image ? (
            <div className="relative aspect-[16/10] w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.title} application screenshot`}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="w-full rounded-lg border border-[var(--border)] overflow-hidden">
              <ProjectPreviewPanel project={project} />
            </div>
          )}
        </section>

        {/* Problem */}
        <section className="py-10 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)]">
              01 · Problem
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[15px] md:text-base leading-[1.72] text-[var(--fg-secondary)]">
              {project.problem}
            </p>
          </div>
        </section>

        {/* Architecture Flow */}
        <section className="py-10 border-t border-[var(--border)] space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                02 · Architecture
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-[15px] md:text-base leading-[1.72] text-[var(--fg-secondary)]">
                {project.architecture.overview}
              </p>
            </div>
          </div>

          {/* Pipeline Diagram */}
          <div
            aria-label="System pipeline stages"
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              project.architecture.steps.length === 4
                ? "lg:grid-cols-4"
                : "lg:grid-cols-3"
            } gap-3`}
          >
            {project.architecture.steps.map((step, i) => (
              <div
                key={step.id}
                className="relative p-4 rounded-lg border border-[var(--border)] bg-[var(--surface)]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] text-[var(--accent)] tabular-nums">
                    STEP 0{i + 1}
                  </span>
                  {i < project.architecture.steps.length - 1 ? (
                    <ArrowRight
                      className="hidden lg:block w-3 h-3 text-[var(--fg-muted)]"
                      aria-hidden
                    />
                  ) : null}
                </div>
                <p className="text-sm font-medium text-[var(--fg)]">
                  {step.label}
                </p>
                <p className="font-mono text-[11px] text-[var(--fg-muted)] mt-0.5">
                  {step.sublabel}
                </p>
                {step.note ? (
                  <p className="text-xs text-[var(--fg-secondary)] mt-2 leading-snug">
                    {step.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          {/* Technical Decisions */}
          <div className="pt-4 space-y-6">
            {project.architecture.decisions.map((decision) => (
              <div
                key={decision.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h3 className="text-sm font-medium text-[var(--fg)]">
                    {decision.title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {decision.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section className="py-10 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)]">
              03 · Outcomes
            </h2>
          </div>
          <div className="md:col-span-8 space-y-3">
            <ul className="space-y-3">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="pl-4 relative text-sm md:text-[15px] leading-relaxed text-[var(--fg-secondary)] before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-px before:bg-[var(--accent)]"
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-10 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)]">
              04 · Stack
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <nav
          aria-label="Next case study"
          className="mt-8 pt-10 border-t border-[var(--border)] flex items-center justify-between gap-4"
        >
          <Link
            href="/#work"
            className="font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
          >
            All Projects
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 text-right"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                Next Project
              </p>
              <p className="text-base font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight
              className="w-4 h-4 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </nav>
      </article>
    </main>
  );
}

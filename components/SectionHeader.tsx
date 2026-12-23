interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
        <span className="text-[var(--accent)] tabular-nums">{index}</span>
        <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden />
        <span>{label}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg)] leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base md:text-[17px] leading-relaxed text-[var(--fg-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}


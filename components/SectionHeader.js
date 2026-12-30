import Reveal from './Reveal';

export default function SectionHeader({
  number,
  eyebrow,
  title,
  accentDot = true,
  description = ''
}) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <div className="flex items-center gap-4 mb-5">
        <span className="font-mono text-xs tracking-[0.2em] text-crimson-text uppercase">
          {number}
        </span>
        <span className="h-px w-10 bg-crimson/70" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          {eyebrow}
        </span>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.98] text-ink">
          {title}
          {accentDot && (
            <span className="text-crimson-bright" aria-hidden="true">
              .
            </span>
          )}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-muted max-w-md leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';

export default function Journey() {
  const { journey } = portfolioData;
  const sectionRef = useRef(null);
  const [drawProgress, setDrawProgress] = useState(0);

  // Scroll-driven curved red SVG line draw (signature animation from video 00:28–00:30)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDrawProgress(1);
      return;
    }

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      setDrawProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!journey || journey.length === 0) return null;

  const pathLength = 1200;
  const dashOffset = pathLength * (1 - drawProgress);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#0b0607] border-t border-white/10 overflow-hidden"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5.25rem] uppercase leading-[0.88] tracking-wide">
            <span className="block text-ink">MY</span>
            <span className="block text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.28)]">
              JOURNEY.
            </span>
          </h2>
          <p className="text-sm text-muted max-w-xs">
            From school science foundations to AI/ML engineering, hackathons, and internship.
          </p>
        </div>

        {/* Desktop Curved Self-Drawing SVG Timeline */}
        <div className="hidden lg:block relative pt-8 pb-4">
          {/* Background + Animated Crimson SVG Curve */}
          <svg
            viewBox="0 0 1160 150"
            className="w-full h-36 overflow-visible"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 30 120 C 180 120, 180 95, 310 95 C 440 95, 460 72, 580 72 C 720 72, 730 50, 860 50 C 990 50, 1000 28, 1130 28"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 30 120 C 180 120, 180 95, 310 95 C 440 95, 460 72, 580 72 C 720 72, 730 50, 860 50 C 990 50, 1000 28, 1130 28"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={dashOffset}
              style={{
                filter: 'drop-shadow(0 0 10px rgba(239,68,68,0.85))',
                transition: 'stroke-dashoffset 0.12s linear'
              }}
            />
            {[
              { cx: 30, cy: 120, p: 0.05 },
              { cx: 310, cy: 95, p: 0.25 },
              { cx: 580, cy: 72, p: 0.48 },
              { cx: 860, cy: 50, p: 0.72 },
              { cx: 1130, cy: 28, p: 0.92 }
            ].map((node, i) => (
              <circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r={drawProgress >= node.p ? 7 : 5}
                fill={drawProgress >= node.p ? '#ef4444' : '#140c0e'}
                stroke="#f87171"
                strokeWidth="2"
                style={{
                  filter:
                    drawProgress >= node.p
                      ? 'drop-shadow(0 0 12px rgba(239,68,68,0.9))'
                      : 'none',
                  transition: 'all 0.25s ease'
                }}
              />
            ))}
          </svg>

          {/* 5 Milestone Columns */}
          <div className="grid grid-cols-5 gap-5 mt-4">
            {journey.map((item, idx) => (
              <WireCard key={item.id} delay={idx * 90} className="space-y-2 pt-2">
                <span className="font-display text-3xl text-crimson-coral block leading-none">
                  {item.marker}
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  {item.label}
                </p>
                <h3 className="text-sm font-bold text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-crimson-text/90 font-medium">
                  {item.organization}
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  {item.description}
                </p>
              </WireCard>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Vertical Timeline with Self-Drawing Line */}
        <div className="lg:hidden relative pl-8 space-y-8">
          <div
            className="absolute left-2 top-1 bottom-1 w-[2px] bg-white/10"
            aria-hidden="true"
          />
          <div
            className="absolute left-2 top-1 w-[2px] bg-crimson-bright shadow-[0_0_12px_rgba(239,68,68,0.8)] origin-top transition-transform duration-150"
            style={{
              height: 'calc(100% - 8px)',
              transform: `scaleY(${drawProgress})`
            }}
            aria-hidden="true"
          />

          {journey.map((item, idx) => (
            <WireCard key={`m-${item.id}`} delay={idx * 70} className="relative">
              <span
                className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-obsidian border-2 border-crimson-coral shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                aria-hidden="true"
              />
              <span className="font-display text-3xl text-crimson-coral leading-none block">
                {item.marker}
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim mt-1">
                {item.label}
              </p>
              <h3 className="text-base font-bold text-ink mt-1">{item.title}</h3>
              <p className="text-xs text-crimson-text font-medium mt-0.5">
                {item.organization}
              </p>
              <p className="text-xs sm:text-sm text-muted leading-relaxed mt-1.5">
                {item.description}
              </p>
            </WireCard>
          ))}
        </div>
      </div>
    </section>
  );
}

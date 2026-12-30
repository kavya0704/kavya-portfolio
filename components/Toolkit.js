import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';
import TiltCard from './TiltCard';

export default function Toolkit() {
  const { skills } = portfolioData;
  const categories = (skills?.categories || []).filter(
    (c) => c.items && c.items.length > 0
  );
  const marqueeItems = skills?.marquee || [];

  if (categories.length === 0 && marqueeItems.length === 0) return null;

  return (
    <section
      id="toolkit"
      className="relative py-20 sm:py-28 bg-[#0b0607] border-t border-white/10 overflow-hidden"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5.25rem] uppercase leading-[0.88] tracking-wide">
            <span className="block text-ink">THE</span>
            <span className="block text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.28)]">
              TOOLKIT.
            </span>
          </h2>
          <p className="text-sm text-muted max-w-sm leading-relaxed">
            Python, computer vision, backend APIs, and modern web frameworks I ship with.
          </p>
        </div>

        {/* Wireframe-Reveal Bento Grid (matching video 00:22–00:24) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, idx) => (
            <WireCard
              key={cat.title}
              delay={idx * 85}
              className={idx === 0 && categories.length === 5 ? 'lg:col-span-2' : ''}
            >
              <TiltCard
                maxTilt={3.5}
                className="h-full rounded-xl border border-white/10 hover:border-crimson/60 bg-[#140c0e] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-ink tracking-tight">
                      {cat.title}
                    </h3>
                    <span className="font-mono text-[11px] text-crimson-coral">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <ul className="relative z-10 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1 rounded border border-white/12 bg-[#080607] font-mono text-xs text-ink/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </WireCard>
          ))}
        </div>
      </div>

      {/* Smooth Infinite Scrolling Marquee */}
      {marqueeItems.length > 0 && (
        <div
          className="marquee-wrapper relative mt-14 border-y border-white/10 bg-[#080607] py-4 overflow-hidden"
          aria-label="Core skills marquee"
        >
          <div className="marquee-track flex items-center gap-8 pr-8">
            {marqueeItems.map((skill) => (
              <div key={`a-${skill}`} className="flex items-center gap-8 shrink-0">
                <span className="font-display text-xl sm:text-2xl uppercase tracking-wider text-ink/85">
                  {skill}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-coral shrink-0" aria-hidden="true" />
              </div>
            ))}
            {marqueeItems.map((skill) => (
              <div
                key={`b-${skill}`}
                aria-hidden="true"
                className="marquee-duplicate flex items-center gap-8 shrink-0"
              >
                <span className="font-display text-xl sm:text-2xl uppercase tracking-wider text-ink/85">
                  {skill}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-coral shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

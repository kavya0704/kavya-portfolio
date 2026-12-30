import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';
import TiltCard from './TiltCard';

export default function Experience() {
  const { internships } = portfolioData;
  if (!internships || internships.length === 0) return null;

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#0b0607] border-t border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-20 left-1/4 w-[500px] h-[300px] bg-[radial-gradient(circle,rgba(220,38,38,0.16),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5.25rem] uppercase leading-[0.88] tracking-wide">
            <span className="block text-ink">MY</span>
            <span className="block text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.3)]">
              INTERNSHIPS.
            </span>
          </h2>
          <p className="text-sm text-muted max-w-xs leading-relaxed">
            Real engineering experience through structured, performance-based programs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {internships.map((item, idx) => (
            <WireCard key={item.id} delay={idx * 100}>
              <TiltCard
                maxTilt={3}
                className="group rounded-xl border border-white/12 hover:border-crimson/65 bg-[#140c0e] p-6 sm:p-10 transition-all hover:shadow-[0_28px_60px_-24px_rgba(220,38,38,0.42)]"
              >
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-5xl text-crimson-coral leading-none">
                        {item.number}
                      </span>
                      <span className="px-2.5 py-1 rounded-full border border-crimson/55 bg-crimson/15 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                        {item.status}
                      </span>
                    </div>
                    <div className="space-y-1.5 font-mono text-xs text-muted">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-crimson-coral shrink-0" aria-hidden="true" />
                        <span>{item.period}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-crimson-coral shrink-0" aria-hidden="true" />
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                        {item.role}
                      </h3>
                      <p className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-[0.1em] text-crimson-coral mt-1">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.company}</span>
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[62ch]">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded border border-white/12 bg-[#0b0607] font-mono text-[11px] text-ink/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </WireCard>
          ))}
        </div>
      </div>
    </section>
  );
}

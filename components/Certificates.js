import { Award, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';
import TiltCard from './TiltCard';

export default function Certificates() {
  const { certifications } = portfolioData;
  if (!certifications || certifications.length === 0) return null;

  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-28 bg-[#080607] border-t border-white/10 overflow-hidden"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5rem] uppercase leading-[0.88] tracking-wide">
            <span className="text-ink">MY </span>
            <span className="text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.28)]">
              CERTIFICATES.
            </span>
          </h2>
          <p className="text-sm text-muted max-w-xs">
            Verified coursework recorded in my resume and profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <WireCard key={cert.id} delay={idx * 90}>
              <TiltCard
                maxTilt={4}
                className="h-full rounded-xl border border-white/12 hover:border-crimson/65 bg-[#140c0e] overflow-hidden flex flex-col justify-between transition-colors"
              >
                {/* Clean credential header visual (no fake scanned certificate image) */}
                <div className="relative p-6 border-b border-white/10 bg-[linear-gradient(135deg,#1d0a0d_0%,#0e0809_100%)] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg border border-crimson/55 bg-crimson/15 text-crimson-coral flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-coral">
                        {cert.issuer}
                      </p>
                      <p className="font-display text-xl uppercase tracking-wide text-ink">
                        Certificate of Completion
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-crimson-coral shrink-0" aria-hidden="true" />
                </div>

                <div className="relative z-10 p-6 space-y-2">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                    {cert.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-ink">{cert.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </TiltCard>
            </WireCard>
          ))}
        </div>
      </div>
    </section>
  );
}

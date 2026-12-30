import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';

export default function About() {
  const { profile } = portfolioData;
  const words = profile.approachParagraph.split(' ');
  const paragraphRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // Scroll-linked progressive word illumination (from the video 00:08–00:10)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    const handleScroll = () => {
      const el = paragraphRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const highlightTokens = ['Artificial', 'Intelligence,', 'Machine', 'Learning,', 'Python,', 'computer', 'vision,', 'working', 'products.'];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#080607] overflow-hidden"
    >
      {/* Subtle top warm red ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 w-[520px] h-[360px] bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column — Heading, Facts Table, & Portrait */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.1]">
              Background &amp;
              <span className="block font-display uppercase tracking-wide text-crimson-coral text-4xl sm:text-5xl mt-1">
                Approach
              </span>
            </h2>
          </div>

          <dl className="border-t border-white/10 divide-y divide-white/10 text-sm">
            {profile.factRows.map((row) => (
              <div
                key={row.label}
                className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
              >
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                  {row.label}
                </dt>
                <dd className="col-span-8 text-ink/95 font-medium text-right sm:text-left">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Secondary photo card (photo-2.jpg, photo-1.jpg removed) */}
          <WireCard className="rounded-xl overflow-hidden border border-white/15 bg-[#140c0e] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={profile.aboutPhoto.src}
                alt={profile.aboutPhoto.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: profile.aboutPhoto.objectPosition }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080607]/65 via-transparent to-transparent"
                aria-hidden="true"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-[#080607]/85 border border-crimson/50 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                {profile.location} · {profile.expectedGraduation}
              </span>
            </div>
          </WireCard>
        </div>

        {/* Right Column — Scroll-Illuminated Manifesto + Approach Note */}
        <div className="lg:col-span-7 space-y-12 lg:pt-2">
          <p
            ref={paragraphRef}
            className="text-2xl sm:text-3xl md:text-[2.15rem] font-medium leading-[1.32] tracking-[-0.02em]"
          >
            {words.map((word, index) => {
              const threshold = index / Math.max(words.length - 1, 1);
              const active = progress >= threshold * 0.92;
              const isAccent = highlightTokens.includes(word);
              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block mr-[0.26em] transition-colors duration-300 ${
                    active
                      ? isAccent
                        ? 'text-crimson-coral'
                        : 'text-ink'
                      : 'text-white/20'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>

          <WireCard
            delay={120}
            className="pt-8 border-t border-white/10 space-y-3"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-crimson-coral">
              Approach
            </p>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
              {profile.approachNote}
            </p>
          </WireCard>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { portfolioData } from '../data/portfolio';

const WORDMARK = 'PORTFOLIO'.split('');

export default function Hero() {
  const { profile, contact } = portfolioData;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Subtle ambient pointer parallax for depth (desktop hover only, respects reduced motion)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100dvh] lg:h-[100dvh] lg:max-h-[920px] spotlight-stage flex flex-col justify-between overflow-hidden pt-20 pb-0"
    >
      {/* Subtle architectural vignette edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_70%_at_50%_46%,transparent_38%,rgba(8,6,7,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Ambient breathing crimson spotlight halo behind the cutout portrait */}
      <div
        className="hero-halo pointer-events-none absolute left-1/2 top-[56%] w-[min(680px,92vw)] h-[min(560px,72vh)] rounded-full bg-[radial-gradient(circle,rgba(232,61,53,0.42)_0%,rgba(153,27,27,0.2)_38%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Top Corner Editorial Meta */}
      <div className="editorial-container relative z-30 flex items-start justify-between gap-4 text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] text-muted pt-3 sm:pt-1">
        <div className="space-y-0.5">
          <p className="text-ink/95">{profile.cornerLeftTop}</p>
          <p className="text-dim">{profile.cornerLeftBottom}</p>
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-ink/95 hover:text-crimson-text transition-colors text-right"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-crimson-bright animate-pulse"
            aria-hidden="true"
          />
          <span>{profile.cornerRight}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Main Centerpiece: Letter-by-Letter Neon PORTFOLIO + Seamless Cutout Portrait */}
      <div className="relative z-10 flex-1 flex flex-col justify-end items-center w-full">
        {/* Giant Edge-to-Edge Letter-by-Letter Animated PORTFOLIO */}
        <div
          className="hero-wordmark-wrap absolute inset-x-0 top-[7%] sm:top-[6%] md:top-[4%] lg:top-[5%] flex justify-center items-center px-2 sm:px-5 select-none pointer-events-none z-10"
          style={{
            transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -6}px, 0)`,
            transition: 'transform 0.35s ease-out'
          }}
          aria-hidden="true"
        >
          <div className="flex items-center justify-center leading-[0.82] font-display uppercase text-[clamp(4.4rem,21vw,19.5rem)] tracking-[0.012em]">
            {WORDMARK.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="hero-letter"
                style={{
                  animationDelay: `${0.08 + idx * 0.11}s`
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Seamless Transparent Cutout Portrait — Pops Up After PORTFOLIO Types In */}
        <div
          className="relative z-20 flex justify-center items-end w-full pointer-events-none mt-20 sm:mt-24 lg:mt-0"
          style={{
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 6}px, 0)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div className="hero-enter-portrait w-[300px] sm:w-[390px] md:w-[440px] lg:w-[470px] xl:w-[510px] flex justify-center items-end">
            <img
              src={profile.heroPhoto.src}
              alt={profile.heroPhoto.alt}
              loading="eager"
              fetchPriority="high"
              className="w-full h-auto max-h-[54vh] lg:max-h-[72vh] object-contain object-bottom select-none"
            />
          </div>
        </div>

        {/* Left Overlay — Handwritten "Hello, I'm" + Name + Role + Intro + CTAs */}
        <div className="hero-enter-left relative lg:absolute lg:left-8 xl:left-12 lg:bottom-9 z-30 w-full lg:w-auto max-w-sm lg:max-w-[335px] px-5 sm:px-8 lg:px-0 -mt-12 lg:mt-0 pb-2 lg:pb-0 text-center lg:text-left">
          <p className="font-script text-3xl sm:text-4xl lg:text-[2.6rem] text-ink -mb-1 lg:-rotate-3 inline-block drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]">
            Hello, I&apos;m
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] uppercase leading-[0.92] tracking-[0.02em] text-ink drop-shadow-[0_8px_22px_rgba(0,0,0,0.95)]">
            {profile.firstName}{' '}
            <span className="lg:block">{profile.lastName}</span>
          </h1>
          <p className="font-display text-sm sm:text-base tracking-[0.07em] uppercase text-crimson-coral mt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {profile.headline}
          </p>
          <p className="text-xs sm:text-sm text-muted leading-relaxed mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {profile.heroIntro}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-4">
            <a href="#projects" className="btn-primary text-xs px-5 py-2.5 min-h-[42px]">
              View My Work
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-white/15 bg-[#120b0c]/88 hover:border-crimson hover:text-crimson-text flex items-center justify-center text-ink transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full border border-white/15 bg-[#120b0c]/88 hover:border-crimson hover:text-crimson-text flex items-center justify-center text-ink transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label={`Email ${contact.email}`}
              className="w-10 h-10 rounded-full border border-white/15 bg-[#120b0c]/88 hover:border-crimson hover:text-crimson-text flex items-center justify-center text-ink transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Overlay — Verified Stats Strip */}
        <div className="hero-enter-right relative lg:absolute lg:right-8 xl:right-12 lg:bottom-9 z-30 mt-5 mb-7 lg:my-0 px-5 sm:px-8 lg:px-0 flex lg:flex-col items-center lg:items-end justify-center gap-6 sm:gap-8 lg:gap-3.5 text-center lg:text-right">
          {profile.heroStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col lg:flex-row lg:items-baseline gap-0.5 lg:gap-2.5"
            >
              <span className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] leading-none text-crimson-coral tabular-nums drop-shadow-[0_0_16px_rgba(239,68,68,0.35)]">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs font-mono text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Soft bottom fade line separating Hero from Background & Approach */}
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-crimson/45 to-transparent z-30"
        aria-hidden="true"
      />
    </section>
  );
}

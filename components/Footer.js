import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080607] border-t border-white/10 pt-10 pb-8 overflow-hidden">
      <div className="editorial-container space-y-6">
        {/* Giant Edge-to-Edge Outlined Name (matching video 00:34–00:36) */}
        <div className="w-full text-center select-none overflow-hidden py-2">
          <p
            aria-hidden="true"
            className="footer-outline-name font-display uppercase whitespace-nowrap leading-[0.86] tracking-[0.02em] text-[clamp(2.8rem,12vw,9.5rem)]"
          >
            {profile.name}
          </p>
        </div>

        {/* Minimal bottom line */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-dim">
          <p>
            © {currentYear} {profile.name}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy" className="hover:text-ink transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors">
              Terms
            </Link>
            <span className="hidden sm:inline text-white/15">|</span>
            <span>{profile.location}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-ink hover:text-crimson-coral transition-colors min-h-[36px]"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

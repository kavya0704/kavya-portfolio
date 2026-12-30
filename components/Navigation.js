import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Work', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#toolkit', id: 'toolkit' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

export default function Navigation({ isHome = true }) {
  const [activeId, setActiveId] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!isHome) return;

      const offset = window.scrollY + 240;
      let current = 'top';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const resolveHref = (href) => (isHome ? href : `/${href}`);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Floating centered frosted pill dock matching the video choreography */}
      <header className="fixed top-3.5 sm:top-5 inset-x-0 z-50 pointer-events-none flex justify-center px-3">
        <div
          className={`pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full border transition-all duration-300 backdrop-blur-xl ${
            scrolled || !isHome
              ? 'bg-[#120b0c]/88 border-white/15 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)]'
              : 'bg-[#120b0c]/62 border-white/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.75)]'
          }`}
        >
          {/* Red circular monogram anchor */}
          <Link
            href="/"
            aria-label={`${portfolioData.profile.name} — Home`}
            className="w-8 h-8 rounded-full bg-crimson hover:bg-crimson-bright text-white flex items-center justify-center font-display text-xs tracking-wider transition-transform hover:scale-105 shrink-0"
          >
            {portfolioData.profile.initials}
          </Link>

          {/* Desktop links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 px-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isHome && activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={resolveHref(link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'bg-crimson text-white shadow-[0_0_16px_rgba(220,38,38,0.5)]'
                      : 'text-muted hover:text-ink hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Compact mobile brand label */}
          <span className="md:hidden font-display text-sm tracking-wider text-ink px-2 uppercase">
            {portfolioData.profile.name}
          </span>

          {/* Resume icon pill */}
          <a
            href={portfolioData.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF"
            title="View Resume (PDF)"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-crimson/45 bg-crimson/15 hover:bg-crimson text-ink text-xs font-medium transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-8 h-8 rounded-full border border-white/15 bg-white/5 text-ink flex items-center justify-center hover:border-crimson transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 md:hidden bg-[#080607]/96 backdrop-blur-xl pt-24 px-6 pb-10 overflow-y-auto flex flex-col justify-between"
        >
          <nav aria-label="Mobile Navigation" className="space-y-1">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={resolveHref(link.href)}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 border-b border-white/10 text-ink hover:text-crimson-text transition-colors"
              >
                <span className="font-display text-3xl uppercase tracking-wide">
                  {link.label}
                </span>
                <span className="font-mono text-xs text-crimson-text">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <a
            href={portfolioData.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="btn-primary w-full mt-8"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Resume (PDF)</span>
          </a>
        </div>
      )}
    </>
  );
}

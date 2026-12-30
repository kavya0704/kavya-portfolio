import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { portfolioData } from '../data/portfolio';

export default function TermsPage() {
  const { profile, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-obsidian text-ink flex flex-col">
      <Head>
        <title>Terms of Use — {profile.name}</title>
        <meta
          name="description"
          content={`Terms of use for the personal portfolio website of ${profile.name}.`}
        />
      </Head>

      <Navigation isHome={false} />

      <main id="main-content" className="flex-1 pt-28 pb-20">
        <div className="editorial-container max-w-3xl space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-crimson-text" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <header className="space-y-3 pb-8 border-b border-white/10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson-text">
              Legal
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-ink">
              Terms of Use<span className="text-crimson-bright">.</span>
            </h1>
            <p className="font-mono text-xs text-dim">
              Last updated: December 2026
            </p>
          </header>

          <div className="space-y-8 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                1. Purpose
              </h2>
              <p>
                This website is provided by {profile.name} for informational purposes, showcasing software projects, academic background, and professional contact information.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                2. Intellectual Property
              </h2>
              <p>
                Personal photographs, written descriptions, and site branding belong to {profile.name} unless noted otherwise. Open-source project code hosted on GitHub is governed by the license inside each respective repository.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                3. Accuracy &amp; Availability
              </h2>
              <p>
                Project prototypes and live links are presented as-is. While details are kept accurate and up to date, external deployments and third-party services may occasionally change or be temporarily unavailable.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                4. External Links
              </h2>
              <p>
                Links to external repositories, profiles, and demonstrations are provided for convenience. {profile.name} is not responsible for the content or practices of third-party websites.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                5. Contact
              </h2>
              <p>
                Questions regarding these terms can be sent to{' '}
                <a href={`mailto:${contact.email}`} className="text-ink underline hover:text-crimson-text">
                  {contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

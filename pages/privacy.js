import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { portfolioData } from '../data/portfolio';

export default function PrivacyPage() {
  const { profile, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-obsidian text-ink flex flex-col">
      <Head>
        <title>Privacy Policy — {profile.name}</title>
        <meta
          name="description"
          content={`Privacy policy for the personal portfolio website of ${profile.name}.`}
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
              Privacy Policy<span className="text-crimson-bright">.</span>
            </h1>
            <p className="font-mono text-xs text-dim">
              Last updated: December 2026
            </p>
          </header>

          <div className="space-y-8 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                1. Overview
              </h2>
              <p>
                This website is the personal portfolio of {profile.name}. It exists solely to present education, projects, internships, skills, and contact details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                2. Data Collection &amp; Contact Form
              </h2>
              <p>
                This site does not collect, store, or sell visitor data through the contact form. When you submit the contact form, your browser opens your default email client with a pre-filled draft addressed to{' '}
                <a href={`mailto:${contact.email}`} className="text-ink underline hover:text-crimson-text">
                  {contact.email}
                </a>
                . Sending that email is entirely voluntary.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                3. Cookies &amp; Analytics
              </h2>
              <p>
                This portfolio does not set tracking cookies or run third-party advertising scripts. Standard server logs (such as IP address and browser user agent) may be temporarily processed by the hosting provider (Vercel) for security and reliability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                4. External Links
              </h2>
              <p>
                This site links to external websites including GitHub, LinkedIn, and live project demos. Those sites operate under their own privacy policies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink">
                5. Contact
              </h2>
              <p>
                For any questions about this privacy policy, email{' '}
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

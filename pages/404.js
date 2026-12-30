import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { portfolioData } from '../data/portfolio';

export default function Custom404() {
  return (
    <div className="min-h-screen bg-obsidian text-ink flex flex-col">
      <Head>
        <title>404 — Page Not Found | {portfolioData.profile.name}</title>
        <meta name="robots" content="noindex, follow" />
      </Head>

      <Navigation isHome={false} />

      <main
        id="main-content"
        className="flex-1 pt-28 pb-20 flex items-center justify-center"
      >
        <div className="editorial-container max-w-lg text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-crimson-text">
            Error 404
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-tight text-ink">
            Not Found<span className="text-crimson-bright">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <div className="pt-2">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

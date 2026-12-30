import Head from 'next/head';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Toolkit from '../components/Toolkit';
import Certificates from '../components/Certificates';
import Journey from '../components/Journey';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { portfolioData } from '../data/portfolio';

export default function Home() {
  const { profile } = portfolioData;
  const pageTitle = `${profile.name} — AI/ML Student, Python & Web Developer`;
  const pageDescription = profile.heroIntro;
  const ogImage = `${profile.siteUrl}/projects/raksha-ai/dashboard.png`;

  return (
    <div className="min-h-screen bg-obsidian text-ink">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="author" content={profile.name} />
        <link rel="canonical" href={profile.siteUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={profile.siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
      </Head>

      <Navigation isHome />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Toolkit />
        <Certificates />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

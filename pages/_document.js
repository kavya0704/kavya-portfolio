import { Html, Head, Main, NextScript } from 'next/document';
import { portfolioData } from '../data/portfolio';

export default function Document() {
  const { profile, contact } = portfolioData;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${profile.siteUrl}/#person`,
        name: profile.name,
        url: profile.siteUrl,
        jobTitle: profile.headline,
        worksFor: {
          '@type': 'CollegeOrUniversity',
          name: profile.college
        },
        alumniOf: profile.college,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressCountry: 'IN'
        },
        sameAs: [contact.github, contact.linkedin]
      },
      {
        '@type': 'WebSite',
        '@id': `${profile.siteUrl}/#website`,
        url: profile.siteUrl,
        name: `${profile.name} — Portfolio`,
        description: profile.heroIntro,
        publisher: { '@id': `${profile.siteUrl}/#person` }
      }
    ]
  };

  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#080607" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />

        {/* Google Fonts: Anton (condensed display), Caveat (script), Inter, JetBrains Mono */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <body className="bg-[#080607] text-[#f5f2ed] antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

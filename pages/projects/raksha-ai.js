import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Cpu, Eye } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { GithubIcon } from '../../components/ui/SocialIcons';
import { projects } from '../../data/projects';
import { portfolioData } from '../../data/portfolio';

export default function RakshaProjectPage() {
  const raksha = projects.find((p) => p.slug === 'raksha-ai');
  const { profile } = portfolioData;

  return (
    <div className="min-h-screen bg-obsidian text-ink flex flex-col">
      <Head>
        <title>RAKSHA AI 2.0 — Case Study | {profile.name}</title>
        <meta
          name="description"
          content="RAKSHA AI 2.0 is an edge-first intelligent video analytics prototype by Kavya Shaw combining YOLOv8, OpenCV, FastAPI, MQTT, WebSockets, and a React monitoring dashboard."
        />
        <meta
          property="og:title"
          content={`RAKSHA AI 2.0 — Case Study | ${profile.name}`}
        />
        <meta
          property="og:description"
          content="Edge-first video analytics platform prototype (SIH26187). Local inference, CLAHE enhancement, object filtering, and offline SQLite synchronization over MQTT."
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:image"
          content={`${profile.siteUrl}/projects/raksha-ai/dashboard.png`}
        />
      </Head>

      <Navigation isHome={false} />

      <main id="main-content" className="flex-1 pt-28 pb-24">
        <div className="editorial-container max-w-4xl">
          {/* Back Link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4 text-crimson-text" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          {/* Header */}
          <header className="space-y-5 pb-10 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 border border-crimson/70 bg-crimson/15 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                SIH26187 · Ministry of Home Affairs
              </span>
              <span className="px-3 py-1 border border-white/15 bg-[#121214] font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Edge-First Prototype
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.96] text-ink">
              RAKSHA AI 2.0
              <span className="text-crimson-bright" aria-hidden="true">
                .
              </span>
            </h1>
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-crimson-text">
              रक्षा AI — AI-Based Video Analytics Platform for Border Surveillance
            </p>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
              {raksha.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={raksha.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Launch Live Prototype</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={raksha.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Source</span>
              </a>
            </div>
          </header>

          {/* Main Dashboard Screenshot */}
          <figure className="my-12 border border-white/15 bg-[#121214] overflow-hidden">
            <img
              src={raksha.images.dashboard}
              alt="RAKSHA AI 2.0 operations dashboard prototype with GIS map, camera matrix, and incident stream"
              className="w-full h-auto object-cover"
            />
            <figcaption className="px-4 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span>Operations Dashboard Prototype</span>
              <span className="text-crimson-text">SIH26187</span>
            </figcaption>
          </figure>

          {/* Detailed Sections */}
          <div className="space-y-16 text-muted leading-relaxed">
            <section className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
                01 / Operational Challenge
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Passive Monitoring &amp; Frontier Link Constraints
              </h2>
              <p className="text-sm sm:text-base">{raksha.problem}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 border border-white/10 bg-[#121214] space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-crimson-text">
                    Existing Limitation
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li>• Sentry fatigue reduces vigilance during long shifts.</li>
                    <li>• Harmless wildlife triggers frequent false alarms.</li>
                    <li>• Network outages can silently drop cloud alerts.</li>
                  </ul>
                </div>
                <div className="p-5 border border-crimson/45 bg-[#121214] space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                    RAKSHA AI 2.0 Approach
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li>• Edge-first YOLOv8 inference near the camera feed.</li>
                    <li>• Non-alerting safe tags for harmless border wildlife.</li>
                    <li>• Local SQLite store-and-forward buffers every alert.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
                02 / Computer Vision Pipeline
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Atmospheric De-Noising &amp; Object Tracking
              </h2>
              <div className="border border-white/10 bg-[#121214] p-6 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="p-2.5 border border-crimson/50 bg-crimson/10 text-crimson-text shrink-0">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      CLAHE in LAB Color Space
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      Contrast-Limited Adaptive Histogram Equalization enhances luminance (L) while preserving color channels (A, B), improving visibility in fog, haze, and dust conditions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pt-5 border-t border-white/10">
                  <span className="p-2.5 border border-crimson/50 bg-crimson/10 text-crimson-text shrink-0">
                    <Cpu className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      YOLOv8 &amp; Centroid Tracking
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      Ultralytics YOLOv8 detects humans, vehicles, and wildlife per frame. Centroid tracking maintains identity across frames to check directional crossings against virtual tripwires.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <figure className="border border-white/10 bg-[#121214] overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] w-full bg-[#080808] overflow-hidden">
                    <img
                      src={raksha.images.thermal}
                      alt="Virtual tripwire and sterile zone calibration view"
                      loading="lazy"
                      className="w-full h-full object-cover object-left-top"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 border-t border-white/10 font-mono text-[11px] text-dim">
                    Virtual Tripwire &amp; Sterile Zone Calibration
                  </figcaption>
                </figure>
                <figure className="border border-white/10 bg-[#121214] overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] w-full bg-[#080808] overflow-hidden">
                    <img
                      src={raksha.images.hud}
                      alt="Perimeter zone configuration panel"
                      loading="lazy"
                      className="w-full h-full object-cover object-left-top"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 border-t border-white/10 font-mono text-[11px] text-dim">
                    Perimeter Zone &amp; Rule Configuration
                  </figcaption>
                </figure>
              </div>
            </section>

            <section className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
                03 / Resilient Networking
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Offline-First SQLite Buffer &amp; MQTT Sync
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 border border-white/10 bg-[#121214]">
                  <p className="font-mono text-[11px] text-crimson-text mb-1">01 / LOCAL</p>
                  <h3 className="font-display text-base font-semibold text-ink mb-2">
                    Encrypted SQLite
                  </h3>
                  <p className="text-sm text-muted">
                    Every incident timestamp, zone, snapshot, and label is committed locally first.
                  </p>
                </div>
                <div className="p-5 border border-white/10 bg-[#121214]">
                  <p className="font-mono text-[11px] text-crimson-text mb-1">02 / BROKER</p>
                  <h3 className="font-display text-base font-semibold text-ink mb-2">
                    MQTT Transport
                  </h3>
                  <p className="text-sm text-muted">
                    Lightweight pub/sub queues and syncs alerts automatically when links recover.
                  </p>
                </div>
                <div className="p-5 border border-white/10 bg-[#121214]">
                  <p className="font-mono text-[11px] text-crimson-text mb-1">03 / LIVE UI</p>
                  <h3 className="font-display text-base font-semibold text-ink mb-2">
                    FastAPI WebSockets
                  </h3>
                  <p className="text-sm text-muted">
                    Broadcasts synced incidents directly into active React monitoring dashboards.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
                04 / Architecture Stack
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Technologies Employed
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {raksha.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="p-3.5 border border-white/10 bg-[#121214] text-center font-mono text-xs text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-crimson-text" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="flex flex-wrap gap-3">
              <a
                href={raksha.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs px-4 py-2.5"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={raksha.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs px-4 py-2.5"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

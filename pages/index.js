import { useState, useEffect, useRef, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Play,
  ExternalLink,
  FileText,
  Mail,
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  BookOpen,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { freelanceProcess, services } from '../data/services';
import { skillCategories } from '../data/skills';
import { GithubIcon, LinkedinIcon } from '../components/ui/SocialIcons';
import ShotCard from '../components/ui/ShotCard';

const SKILL_COLORS = ['#b68cff', '#3ee7ee', '#7aa2ff', '#5ee6a0', '#ffc66b'];

const NAV_ITEMS = [
  { id: 'hero', label: 'Intro' },
  { id: 'approach', label: 'Approach' },
  { id: 'works', label: 'Works' },
  { id: 'wins', label: 'Achievements' },
  { id: 'exp', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Home() {
  // Active nav link
  const [activeNav, setActiveNav] = useState('hero');

  // 3D skill carousel
  const [skillIdx, setSkillIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1000);

  // Auto-tour state
  const [tourOpen, setTourOpen] = useState(false);
  const [tourAt, setTourAt] = useState(0);
  const [tourTotal, setTourTotal] = useState(0);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourSpeed, setTourSpeed] = useState(1);
  const tourTimerRef = useRef(null);

  // Hero wall parallax ref
  const wallRef = useRef(null);
  // Steps scroll beam ref
  const stepsRef = useRef(null);
  // Strip refs for auto-sliding project galleries
  const stripRefs = useRef([]);

  // Lightbox for viewing project screenshots larger
  const [lightbox, setLightbox] = useState(null);

  // About photo switcher
  const [aboutIdx, setAboutIdx] = useState(0);

  // Copy email feedback
  const [copied, setCopied] = useState(false);

  // Optional inline contact form drawer
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Landing Page',
    budget: '',
    message: '',
    website: '', // honeypot
  });
  const [formStatus, setFormStatus] = useState({ state: 'idle', msg: '' });

  // Ordered projects (Flagship RAKSHA AI 2.0 first)
  const orderedProjects = useMemo(
    () => [...projects].sort((a, b) => a.priority - b.priority),
    []
  );

  // Build hero tiled wall rows combining real screenshots, personal photos, and dark glass artworks
  const wallRows = useMemo(() => {
    const raksha = orderedProjects.find((p) => p.id === 'raksha-ai');
    const career = orderedProjects.find((p) => p.id === 'career-ai');
    const drowsy = orderedProjects.find((p) => p.id === 'drowsiguard');

    const richTiles = [
      { key: 'raksha-dash', project: raksha, item: { src: '/projects/raksha-ai/dashboard.png', alt: 'RAKSHA AI 2.0 dashboard', label: 'RAKSHA AI 2.0' } },
      { key: 'art-neural', project: { color: '#6b4dff' }, item: { src: '/hero/neural-wave.jpg', alt: 'Abstract neural optical fiber artwork' } },
      { key: 'about-1', project: { color: '#119c80' }, item: { src: '/about/photo-1.jpg', alt: 'Kavya Shaw portrait', objectPosition: 'center 22%' } },
      { key: 'art-prism', project: { color: '#0ea5b7' }, item: { src: '/hero/prism-grid.jpg', alt: 'Abstract obsidian prism grid artwork' } },
      { key: 'raksha-hud', project: raksha, item: { src: '/projects/raksha-ai/hud.png', alt: 'RAKSHA AI 2.0 zone panel', label: 'Perimeter Zones' } },
      { key: 'about-2', project: { color: '#e2530f' }, item: { src: '/about/photo-2.jpg', alt: 'Kavya Shaw outdoors', objectPosition: 'center 20%' } },
      { key: 'career-card', project: career, item: career?.gallery?.[0] },
      { key: 'about-3', project: { color: '#2b63e3' }, item: { src: '/about/photo-3.jpg', alt: 'Kavya Shaw outdoor portrait', objectPosition: 'center 20%' } },
      { key: 'drowsy-card', project: drowsy, item: drowsy?.gallery?.[0] },
      { key: 'about-4', project: { color: '#7c3aed' }, item: { src: '/about/photo-4.jpg', alt: 'Kavya Shaw with headphones', objectPosition: 'center 20%' } },
    ].filter((t) => t.project && t.item);

    return [0, 1, 2].map((r) => {
      const shifted = richTiles.slice(r * 3).concat(richTiles.slice(0, r * 3));
      return [...shifted, ...shifted];
    });
  }, [orderedProjects]);

  // Achievements / Wins cards (strictly verified facts — no fake awards!)
  const winsCards = useMemo(
    () => [
      {
        title: 'Smart India Hackathon — SIH26187',
        badge: 'National Level · Prototype',
        wide: true,
        desc: 'Built RAKSHA AI 2.0 under the Smart Automation theme (Ministry of Home Affairs): an edge-first intelligent video analytics prototype combining YOLOv8, OpenCV CLAHE enhancement, local SQLite store-and-forward, MQTT synchronization, and a FastAPI + React dashboard.',
      },
      {
        title: 'Artificial Intelligence Course',
        badge: 'IIT Hub Patna · Certification',
        desc: 'Completed structured AI coursework covering machine learning foundations, algorithmic modeling, and practical Python AI engineering.',
      },
      {
        title: 'JIS Tech Hackathon',
        badge: 'Team Participant',
        desc: 'Collaborated under time constraints to design, prototype, and present end-to-end software solutions for real-world problem statements.',
      },
      {
        title: 'Freelance Web Engineering',
        badge: 'Services · Open for Work',
        desc: services.map((s) => s.title).join(' · ') + ' — fast, responsive Next.js & React websites tailored to business goals. Reach out to discuss scope.',
      },
    ],
    []
  );

  // Experience & Education timeline (verified only)
  const timelineItems = useMemo(
    () => [
      ...(profile.internships || []).map((intern) => ({
        when: intern.period,
        title: intern.role,
        org: `${intern.company} · ${intern.location}`,
        desc: intern.description,
      })),
      ...profile.education.map((edu) => ({
        when: edu.period,
        title: edu.degree,
        org: edu.institution,
        desc: edu.description,
      })),
      ...profile.hackathons.map((h) => ({
        when: h.badge,
        title: `${h.name} — ${h.role}`,
        org: h.problemId ? `${h.problemId} · ${h.theme}` : 'Hackathon Project Experience',
        desc: h.description,
      })),
    ],
    []
  );

  // Reduced motion preference
  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal IntersectionObserver (`.pf-rv` -> `.in`)
  useEffect(() => {
    const els = document.querySelectorAll('.pf-rv');
    if (prefersReducedMotion()) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { threshold: 0.16 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Scroll-spy for floating nav & glowing beam progress `--p` on `#approach`
  useEffect(() => {
    const handleScroll = () => {
      const sections = Array.from(document.querySelectorAll('[data-n]'));
      let current = 'hero';
      for (const s of sections) {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.5) {
          current = s.id;
        }
      }
      setActiveNav(current);

      if (stepsRef.current) {
        const rect = stepsRef.current.getBoundingClientRect();
        const pct = Math.max(
          0,
          Math.min(100, ((window.innerHeight * 0.75 - rect.top) / Math.max(rect.height, 1)) * 100)
        );
        stepsRef.current.style.setProperty('--p', `${pct}%`);
      }
    };

    handleScroll();
    const handleResize = () => setViewportWidth(window.innerWidth);
    handleResize();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Auto-rotate 3D skill carousel every 3s (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (carouselPaused || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setSkillIdx((prev) => (prev + 1) % skillCategories.length);
    }, 3000);
    return () => clearInterval(id);
  }, [carouselPaused]);

  // Auto-cycle About photos every 3.5s
  useEffect(() => {
    const photos = profile.aboutPhotos || [];
    if (photos.length <= 1 || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setAboutIdx((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Auto-sliding project image strips every 2.8s (pauses on hover or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => {
      stripRefs.current.forEach((strip) => {
        if (!strip || strip.matches(':hover')) return;
        const atEnd = strip.scrollLeft + strip.clientWidth + 5 >= strip.scrollWidth;
        strip.scrollLeft = atEnd ? 0 : strip.scrollLeft + 320;
      });
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Auto-tour logic
  const getTourStops = () => Array.from(document.querySelectorAll('main section'));

  const goToStop = (index, pausedOverride, speedOverride) => {
    clearTimeout(tourTimerRef.current);
    const stops = getTourStops();
    if (!stops.length) return;
    if (index >= stops.length) {
      setTourOpen(false);
      return;
    }
    const clamped = Math.max(0, index);
    setTourAt(clamped);
    setTourTotal(stops.length);
    stops[clamped].scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

    const isPaused = pausedOverride !== undefined ? pausedOverride : tourPaused;
    const spd = speedOverride !== undefined ? speedOverride : tourSpeed;
    if (!isPaused) {
      tourTimerRef.current = setTimeout(() => {
        goToStop(clamped + 1, false, spd);
      }, 4000 / spd);
    }
  };

  const startTour = () => {
    setTourOpen(true);
    setTourPaused(false);
    const stops = getTourStops();
    setTourTotal(stops.length);
    goToStop(0, false, tourSpeed);
  };

  const exitTour = () => {
    clearTimeout(tourTimerRef.current);
    setTourOpen(false);
  };

  const togglePauseTour = () => {
    const nextPaused = !tourPaused;
    setTourPaused(nextPaused);
    goToStop(tourAt, nextPaused, tourSpeed);
  };

  const cycleTourSpeed = () => {
    const nextSpeed = tourSpeed === 1 ? 1.5 : tourSpeed === 1.5 ? 2 : 1;
    setTourSpeed(nextSpeed);
    goToStop(tourAt, tourPaused, nextSpeed);
  };

  useEffect(() => {
    return () => clearTimeout(tourTimerRef.current);
  }, []);

  // Pointer parallax on hero wall
  const handleHeroPointerMove = (e) => {
    if (!wallRef.current || prefersReducedMotion()) return;
    const tx = (window.innerWidth / 2 - e.clientX) / 40;
    const ty = (window.innerHeight / 2 - e.clientY) / 40;
    wallRef.current.style.translate = `${tx}px ${ty}px`;
  };

  // Escape key closes lightbox
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (formState.website) return; // spam honeypot
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormStatus({ state: 'error', msg: 'Please fill in your name, email, and message.' });
      return;
    }
    setFormStatus({ state: 'loading', msg: 'Sending your message...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          company: formState.company,
          projectType: formState.projectType,
          budget: formState.budget,
          message: formState.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormStatus({
          state: 'error',
          msg: data.error || 'Could not send right now. Please email me directly.',
        });
        return;
      }
      setFormStatus({
        state: 'success',
        msg: 'Message received! I will get back to you shortly.',
      });
      setFormState({
        name: '',
        email: '',
        company: '',
        projectType: 'Landing Page',
        budget: '',
        message: '',
        website: '',
      });
    } catch {
      setFormStatus({
        state: 'error',
        msg: 'Network error. You can email me directly at ' + profile.contact.email,
      });
    }
  };

  const N = skillCategories.length;
  const flagship = orderedProjects[0];

  return (
    <>
      <Head>
        <title>Kavya Shaw — AI/ML &amp; Web Developer</title>
        <meta
          name="description"
          content="Portfolio of Kavya Shaw, a Computer Science student specializing in AI/ML, building Python applications, computer-vision systems, APIs and modern web experiences."
        />
        <meta
          name="keywords"
          content="Kavya Shaw, AI ML Developer, Python Developer, Computer Vision Developer, Web Developer, Kolkata Developer, RAKSHA AI 2.0, SIH26187"
        />
        <meta name="author" content="Kavya Shaw" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kavya-portfolio-plum.vercel.app" />
        <meta property="og:title" content="Kavya Shaw — AI/ML & Web Developer" />
        <meta
          property="og:description"
          content="Building intelligent software and modern web experiences. Explore RAKSHA AI 2.0, CareerAI Copilot, and DrowsiGuard Pro."
        />
        <meta property="og:image" content="/projects/raksha-ai/dashboard.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kavya Shaw — AI/ML & Web Developer" />
        <meta
          name="twitter:description"
          content="Building intelligent software and modern web experiences."
        />
        <meta name="twitter:image" content="/projects/raksha-ai/dashboard.png" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Floating Pill Navigation */}
      <nav className="pf-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeNav === item.id ? 'on' : undefined}
          >
            {item.label}
          </a>
        ))}
        <button type="button" onClick={startTour} aria-label="Start portfolio tour">
          ▶ Tour
        </button>
      </nav>

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          data-n="Intro"
          className="pf-section pf-hero"
          onPointerMove={handleHeroPointerMove}
        >
          <div className="pf-wall" ref={wallRef} aria-hidden="true">
            {wallRows.map((row, rIdx) => (
              <div className="pf-row" key={rIdx}>
                {row.map((entry, idx) => (
                  <ShotCard
                    key={`${entry.key}-${rIdx}-${idx}`}
                    project={entry.project}
                    item={entry.item}
                    priority={rIdx === 0 && idx < 4}
                  />
                ))}
              </div>
            ))}
          </div>

          <h1>WHAT WILL I BUILD NEXT?</h1>
          <p className="pf-script">
            Small ideas, real code,
            <br />
            and things people can use.
          </p>

          <div>
            <button type="button" className="pf-btn main" onClick={startTour}>
              <Play size={14} fill="currentColor" /> Play portfolio
            </button>
            <a className="pf-btn" href="#works">
              Explore my work
            </a>
          </div>

          <div className="pf-hero-links">
            <a href={profile.contact.github} target="_blank" rel="noreferrer">
              <GithubIcon className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a href={profile.contact.resumeUrl} target="_blank" rel="noreferrer">
              <FileText size={14} /> Resume
            </a>
          </div>
        </section>

        {/* 2. HELLO SECTION */}
        <section id="hello" className="pf-section pf-hello">
          <h2 className="pf-g pf-rv">
            Hi, I’m
            <br />
            {profile.name}.
          </h2>
          <p className="pf-dim pf-rv">{profile.heroBio}</p>
        </section>

        {/* 3. 3D ROTATING SKILL CAROUSEL */}
        <section
          id="skillsec"
          className="pf-section"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
        >
          <h2>What I work with</h2>
          <div className="pf-stage" role="region" aria-label="Technical skills carousel">
            {skillCategories.map((cat, i) => {
              let d = (i - skillIdx + N) % N;
              if (d > N / 2) d -= N;
              const absD = Math.abs(d);
              const offset = Math.min(240, viewportWidth * 0.22);
              const transform = `translateX(${d * offset}px) translateZ(${-absD * 140}px) rotateY(${-d * 18}deg)`;
              const opacity = Math.max(0.15, 1 - absD * 0.3);
              const zIndex = 9 - absD;
              const accent = SKILL_COLORS[i % SKILL_COLORS.length];

              return (
                <div
                  key={cat.name}
                  className="pf-skill"
                  style={{
                    '--c': accent,
                    transform,
                    opacity,
                    zIndex,
                  }}
                  onClick={() => setSkillIdx(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSkillIdx(i);
                    }
                  }}
                >
                  <h3>{cat.name}</h3>
                  <p className="pf-dim" style={{ fontSize: 13 }}>
                    {cat.description}
                  </p>
                  <div className="pf-skill-tags">
                    {cat.skills.map((s) => (
                      <span className="pf-skill-tag" key={s.name}>
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <button
              type="button"
              className="pf-btn"
              onClick={() => setSkillIdx((prev) => (prev - 1 + N) % N)}
              aria-label="Previous skill category"
            >
              ‹
            </button>
            <button
              type="button"
              className="pf-btn"
              onClick={() => setSkillIdx((prev) => (prev + 1) % N)}
              aria-label="Next skill category"
            >
              ›
            </button>
          </div>
        </section>

        {/* 4. APPROACH — SCROLL-DRIVEN GLOWING TIMELINE */}
        <section id="approach" data-n="Approach" className="pf-section">
          <h2>How I build</h2>
          <div className="pf-steps" ref={stepsRef}>
            {freelanceProcess.map((st) => (
              <div className="pf-box pf-rv" key={st.step}>
                <small>Step {st.step}</small>
                <h3>{st.name} — {st.title}</h3>
                <p className="pf-dim">{st.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. QUOTE */}
        <section id="quote" className="pf-section">
          <h2 className="pf-rv">
            Good software starts by
            <br />
            <span className="pf-g">listening to people.</span>
          </h2>
        </section>

        {/* 6. WORKS — ONE FULL SECTION PER VERIFIED PROJECT */}
        <div id="works" data-n="Works">
          {orderedProjects.map((project, pIdx) => (
            <section className="pf-section pf-project" key={project.id} id={`project-${project.id}`}>
              <div className="pf-project-badge">{project.badge}</div>
              <h2 className="pf-rv">{project.title}</h2>
              <p className="pf-dim">{project.summary}</p>
              <p className="pf-project-tech">{project.technologies.join(' · ')}</p>

              <div className="pf-project-actions">
                <a
                  className="pf-btn main"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo <ExternalLink size={14} />
                </a>
                {project.githubUrl ? (
                  <a
                    className="pf-btn"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GithubIcon className="w-4 h-4" /> GitHub
                  </a>
                ) : null}
                {project.id === 'raksha-ai' ? (
                  <Link className="pf-btn" href="/projects/raksha-ai">
                    <BookOpen size={14} /> Full case study
                  </Link>
                ) : null}
              </div>

              <div
                className="pf-strip"
                ref={(el) => {
                  stripRefs.current[pIdx] = el;
                }}
              >
                {(project.gallery || []).map((item, idx) => (
                  <ShotCard
                    key={`${project.id}-shot-${idx}`}
                    project={project}
                    item={item}
                    onClick={() =>
                      item.src
                        ? setLightbox({
                            src: item.src,
                            alt: item.alt || project.title,
                            title: item.label || project.title,
                            projectTitle: project.title,
                            liveUrl: project.liveUrl,
                          })
                        : window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
                    }
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* 7. PORTAL — SPINNING CONIC RING + FLOATING FLAGSHIP */}
        <section id="portal" className="pf-section pf-portal">
          <div className="pf-ring" aria-hidden="true" />
          <ShotCard
            project={flagship}
            item={flagship.gallery?.[0]}
            color="#8b22e0"
            onClick={() => window.open(flagship.liveUrl, '_blank', 'noopener,noreferrer')}
          />
          <h3 style={{ marginTop: 40, zIndex: 1, fontSize: '1.25rem', fontWeight: 700 }}>
            Featured project — {flagship.title}
          </h3>
          <p className="pf-dim" style={{ marginTop: 6, zIndex: 1, fontSize: 14 }}>
            {flagship.badge} · Click card to open live prototype
          </p>
        </section>

        {/* 8. ACHIEVEMENTS / LEARNING */}
        <section id="wins" data-n="Achievements" className="pf-section">
          <h2 className="pf-g pf-rv">
            More than medals.
            <br />
            Lessons learned.
          </h2>
          <div className="pf-cards">
            {winsCards.map((card) => (
              <div
                key={card.title}
                className={`pf-box pf-rv ${card.wide ? 'pf-wide' : ''}`}
              >
                <small>{card.badge}</small>
                <h3>{card.title}</h3>
                <p className="pf-dim">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. EXPERIENCE & EDUCATION */}
        <section id="exp" data-n="Experience" className="pf-section">
          <h2>Experience &amp; Education</h2>
          <div className="pf-time">
            {timelineItems.map((item) => (
              <div className="pf-box pf-rv" key={item.title}>
                <small>{item.when}</small>
                <h3>{item.title}</h3>
                <p style={{ color: '#c8d2f0', fontSize: 14, marginBottom: 6 }}>{item.org}</p>
                <p className="pf-dim" style={{ fontSize: 14 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. ABOUT — SLIDING REVEAL DOORS WITH PHOTO GALLERY */}
        <section id="about" data-n="About" className="pf-section">
          <h2>About me</h2>
          <div id="doors" className="pf-doors pf-rv">
            <div className="pf-about-grid">
              {profile.aboutPhotos?.length ? (
                <div className="pf-about-photo-box">
                  <div
                    className="pf-about-main-photo"
                    role="button"
                    tabIndex={0}
                    aria-label="View photo larger"
                    onClick={() =>
                      setLightbox({
                        src: profile.aboutPhotos[aboutIdx].src,
                        alt: profile.aboutPhotos[aboutIdx].alt,
                        title: profile.name,
                        projectTitle: `${profile.location.display} · Photo ${aboutIdx + 1} / ${profile.aboutPhotos.length}`,
                        liveUrl: profile.contact.linkedin,
                        ctaLabel: 'Open LinkedIn',
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightbox({
                          src: profile.aboutPhotos[aboutIdx].src,
                          alt: profile.aboutPhotos[aboutIdx].alt,
                          title: profile.name,
                          projectTitle: `${profile.location.display} · Photo ${aboutIdx + 1} / ${profile.aboutPhotos.length}`,
                          liveUrl: profile.contact.linkedin,
                          ctaLabel: 'Open LinkedIn',
                        });
                      }
                    }}
                  >
                    {profile.aboutPhotos.map((photo, idx) => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        className={idx === aboutIdx ? 'active' : undefined}
                        loading="lazy"
                      />
                    ))}
                  </div>
                  <div className="pf-about-thumbs">
                    {profile.aboutPhotos.map((photo, idx) => (
                      <button
                        type="button"
                        key={photo.src}
                        className={`pf-about-thumb ${idx === aboutIdx ? 'active' : ''}`}
                        onClick={() => setAboutIdx(idx)}
                        aria-label={`Show photo ${idx + 1}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={photo.src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#3ee7ee',
                  }}
                >
                  {profile.name}
                </span>
                {profile.about.map((para, idx) => (
                  <p key={idx} style={{ color: '#e4e9ff', fontSize: 15.5, lineHeight: 1.7 }}>
                    {para}
                  </p>
                ))}
                <p style={{ color: '#9aa0b5', fontSize: 13.5, fontWeight: 600, marginTop: 4 }}>
                  <span style={{ color: '#3ee7ee' }}>{profile.location.display}</span> · {profile.location.remote}
                </p>
              </div>
            </div>
            <span className="pf-door" aria-hidden="true" />
            <span className="pf-door" aria-hidden="true" />
          </div>
        </section>

        {/* 11. CONTACT — CURVED GLOWING ARC */}
        <section id="contact" data-n="Contact" className="pf-section pf-contact">
          <h2 className="pf-g pf-rv">
            What could we
            <br />
            build together?
          </h2>
          <p className="pf-dim">
            Available for freelance website projects, collaborations, and AI/ML or software internships.
          </p>

          <div id="links" style={{ marginTop: 18 }}>
            <a className="pf-btn main" href={`mailto:${profile.contact.email}`}>
              <Mail size={15} /> Email me
            </a>
            <button type="button" className="pf-btn" onClick={handleCopyEmail}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Email copied' : profile.contact.email}
            </button>
            <a className="pf-btn" href={profile.contact.github} target="_blank" rel="noreferrer">
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a className="pf-btn" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a className="pf-btn" href={profile.contact.resumeUrl} target="_blank" rel="noreferrer">
              <FileText size={15} /> Resume
            </a>
            <button
              type="button"
              className="pf-btn"
              onClick={() => setShowForm((prev) => !prev)}
            >
              <Send size={14} /> {showForm ? 'Hide form' : 'Send message'}
            </button>
          </div>

          {showForm ? (
            <form className="pf-contact-form" onSubmit={handleContactSubmit} noValidate>
              {/* Spam honeypot */}
              <input
                type="text"
                name="website"
                value={formState.website}
                onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  Name *
                  <input
                    className="pf-input"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  Email *
                  <input
                    className="pf-input"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: 12,
                  marginTop: 12,
                }}
              >
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  Company (optional)
                  <input
                    className="pf-input"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="Organization"
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  Project type
                  <select
                    className="pf-input"
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                    style={{ background: '#0d0f17' }}
                  >
                    <option value="Landing Page">Landing Page</option>
                    <option value="Business Website">Business Website</option>
                    <option value="Custom Web Experience">Custom Web Experience</option>
                    <option value="AI/ML Internship">AI/ML Internship</option>
                    <option value="Collaboration">Collaboration</option>
                  </select>
                </label>
              </div>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, marginTop: 12 }}>
                Message *
                <textarea
                  className="pf-input"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your idea, timeline, or opportunity..."
                />
              </label>

              <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="submit"
                  className="pf-btn main"
                  style={{ margin: 0 }}
                  disabled={formStatus.state === 'loading'}
                >
                  <Send size={14} /> {formStatus.state === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
                {formStatus.state === 'success' ? (
                  <span style={{ color: '#5ee6a0', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={15} /> {formStatus.msg}
                  </span>
                ) : formStatus.state === 'error' ? (
                  <span style={{ color: '#ff8a8a', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <AlertCircle size={15} /> {formStatus.msg}
                  </span>
                ) : null}
              </div>
            </form>
          ) : null}
        </section>
      </main>

      <footer className="pf-footer">
        Designed &amp; built by {profile.name} · AI/ML · Python · Web Development · ©{' '}
        {new Date().getFullYear()}
      </footer>

      {/* Floating Auto-Tour Controller */}
      <div className={`pf-tour ${tourOpen ? 'show' : ''}`} role="region" aria-label="Portfolio tour controls">
        <div
          className="pf-tour-prog"
          style={{ width: tourTotal ? `${((tourAt + 1) / tourTotal) * 100}%` : '0%' }}
        />
        <b>
          {tourAt + 1} / {tourTotal || 1}
        </b>
        <button type="button" onClick={() => goToStop(tourAt - 1)} aria-label="Previous section">
          <ChevronLeft size={16} />
        </button>
        <button type="button" onClick={togglePauseTour}>
          {tourPaused ? <Play size={14} /> : <Pause size={14} />}
          <span style={{ marginLeft: 4 }}>{tourPaused ? 'Play' : 'Pause'}</span>
        </button>
        <button type="button" onClick={() => goToStop(tourAt + 1)} aria-label="Next section">
          <ChevronRight size={16} />
        </button>
        <button type="button" onClick={cycleTourSpeed}>
          {tourSpeed}x
        </button>
        <button type="button" onClick={exitTour} aria-label="Exit tour">
          <X size={14} /> Exit
        </button>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox ? (
        <div
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(3, 3, 5, 0.9)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(1040px, 95vw)',
              width: '100%',
              borderRadius: 20,
              overflow: 'hidden',
              background: '#0d0f17',
              border: '1px solid rgba(255,255,255,0.14)',
              boxShadow: '0 30px 90px rgba(0,0,0,0.85)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', display: 'block', background: '#030305' }}
            />
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '14px 20px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{lightbox.title}</div>
                <div style={{ color: '#9aa0b5', fontSize: 13 }}>{lightbox.projectTitle}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a className="pf-btn main" style={{ margin: 0, padding: '8px 16px', fontSize: 13 }} href={lightbox.liveUrl} target="_blank" rel="noreferrer">
                  {lightbox.ctaLabel || 'Open live'} <ExternalLink size={13} />
                </a>
                <button className="pf-btn" style={{ margin: 0, padding: '8px 14px', fontSize: 13 }} onClick={() => setLightbox(null)}>
                  <X size={14} /> Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

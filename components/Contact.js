import { useState } from 'react';
import {
  Mail,
  FileText,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';
import ParticleHeart from './ParticleHeart';

export default function Contact() {
  const { contact } = portfolioData;
  const [form, setForm] = useState({ name: '', org: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.org.trim()) next.org = 'Please enter your company or college.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const subject = encodeURIComponent(
      `Hi Kavya — from ${form.name.trim()} (${form.org.trim()})`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nCompany / College: ${form.org.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmitted({ mailtoUrl, name: form.name.trim() });
    window.location.href = mailtoUrl;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#080607] border-t border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[420px] bg-[radial-gradient(circle,rgba(220,38,38,0.16),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Giant Headline + Social Circles + Compact Form */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-5xl sm:text-7xl md:text-[4.8rem] uppercase leading-[0.88] tracking-wide">
              <span className="block text-ink">LET&apos;S BUILD</span>
              <span className="block text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.28)]">
                SOMETHING SMART.
              </span>
            </h2>

            {/* Circular Social Row matching video 00:34 */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/20 flex items-center justify-center text-ink transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/20 flex items-center justify-center text-ink transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/20 flex items-center justify-center text-ink transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume PDF"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/20 flex items-center justify-center text-ink transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-3.5 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson font-mono text-xs text-muted hover:text-ink transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-crimson-coral" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Form Card */}
          <WireCard className="rounded-xl border border-white/12 bg-[#140c0e]/95 p-6 sm:p-7 max-w-xl">
            {submitted ? (
              <div role="status" aria-live="polite" className="space-y-4">
                <div className="flex items-center gap-2.5 text-ink">
                  <CheckCircle2 className="w-5 h-5 text-crimson-coral shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold">Email Draft Ready</h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  Thanks, {submitted.name}. No server-side form backend is connected here, so your email app was opened with a pre-filled draft to{' '}
                  <span className="text-ink font-medium">{contact.email}</span>.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a href={submitted.mailtoUrl} className="btn-primary text-xs px-4 py-2.5">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({ name: '', org: '', message: '' });
                    }}
                    className="btn-secondary text-xs px-4 py-2.5"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <p className="text-sm font-semibold text-ink">
                  Visiting? Tell me who you are
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="c-name" className="block text-xs text-muted">
                      Your name <span className="text-crimson-coral">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[42px] px-3.5 py-2.5 rounded-md bg-[#080607] border border-white/15 focus:border-crimson-coral text-sm text-ink placeholder:text-dim outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="flex items-center gap-1 text-[11px] text-crimson-text">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="c-org" className="block text-xs text-muted">
                      Company or college <span className="text-crimson-coral">*</span>
                    </label>
                    <input
                      id="c-org"
                      type="text"
                      value={form.org}
                      onChange={handleChange('org')}
                      placeholder="Company or college"
                      aria-invalid={Boolean(errors.org)}
                      className="w-full min-h-[42px] px-3.5 py-2.5 rounded-md bg-[#080607] border border-white/15 focus:border-crimson-coral text-sm text-ink placeholder:text-dim outline-none transition-colors"
                    />
                    {errors.org && (
                      <p role="alert" className="flex items-center gap-1 text-[11px] text-crimson-text">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.org}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-msg" className="block text-xs text-muted">
                    Message <span className="text-crimson-coral">*</span>
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="What are we building together?"
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#080607] border border-white/15 focus:border-crimson-coral text-sm text-ink placeholder:text-dim outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="flex items-center gap-1 text-[11px] text-crimson-text">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button type="submit" className="btn-primary px-5 py-2.5">
                    <span>Say Hi</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[10px] text-dim">
                    Opens pre-filled email draft
                  </span>
                </div>
              </form>
            )}
          </WireCard>
        </div>

        {/* Right: Glowing Interactive Particle Heart Canvas */}
        <div className="lg:col-span-5 flex justify-center">
          <ParticleHeart />
        </div>
      </div>
    </section>
  );
}

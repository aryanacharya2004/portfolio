import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { profile } from '@/data/profile';
import { socials } from '@/data/socials';
import { RevealBlock } from '@/components/animations/RevealText';
import { MagneticButton } from '@/components/animations/MagneticButton';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

function encodeFormData(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', botField: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore silently
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (form.botField) return; // Honeypot triggered

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'Portfolio Inquiry',
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status}).`);
      }

      // Guard against static local dev servers returning HTML instead of handling Netlify Forms
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (isLocal) {
        setStatus('error');
        setErrorMsg(
          'This form submits through Netlify Forms once deployed to Netlify. During local preview, please email me directly using the address on the left.'
        );
        return;
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '', botField: '' });
    } catch {
      setStatus('error');
      setErrorMsg(
        'Could not send the message right now. Please reach out directly via email or LinkedIn.'
      );
    }
  };

  return (
    <section id="contact" className="relative border-t border-line bg-bg-secondary py-24 lg:py-32">
      <div className="section-container">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left Direct Channels */}
          <div className="space-y-8">
            <RevealBlock>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
                08 / Contact
              </p>
              <h2 className="mt-4 font-display text-section font-bold text-fg">
                Let’s talk about your next project or role.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted sm:text-base">
                Whether you are hiring for a Software Developer, Full-Stack, or SDET position — or
                want to discuss a healthcare or web project — feel free to send a message.
              </p>
            </RevealBlock>

            {/* Email & Phone */}
            <RevealBlock delay={0.08} className="space-y-3">
              <div className="rounded-2xl border border-line bg-bg p-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                  Direct Email
                </span>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display text-base sm:text-lg font-semibold text-fg hover:text-accent-secondary break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted transition-colors hover:border-accent-secondary hover:text-fg"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center justify-between rounded-2xl border border-line bg-bg p-5 transition-colors hover:border-line-strong"
              >
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                    Phone
                  </span>
                  <span className="mt-1 block font-display text-base sm:text-lg font-semibold text-fg">
                    {profile.phone}
                  </span>
                </div>
                <Phone className="h-4 w-4 text-accent-secondary" />
              </a>
            </RevealBlock>

            {/* Verified Profiles */}
            <RevealBlock delay={0.14} className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                Verified Links
              </span>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target={s.id === 'email' ? undefined : '_blank'}
                    rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-4 py-2.5 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {s.id === 'linkedin' && <Linkedin className="h-4 w-4 text-accent-secondary" />}
                    {s.id === 'github' && <Github className="h-4 w-4 text-accent" />}
                    {s.id === 'email' && <Mail className="h-4 w-4 text-accent-secondary" />}
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </RevealBlock>
          </div>

          {/* Right Netlify Contact Form */}
          <RevealBlock delay={0.1}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-3xl border border-line-strong bg-bg p-6 sm:p-8 lg:p-10"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Do not fill this out:
                  <input
                    name="bot-field"
                    value={form.botField}
                    onChange={(e) => setForm((f) => ({ ...f, botField: e.target.value }))}
                  />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-fg-subtle">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-line bg-bg-surface px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-fg-subtle">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-line bg-bg-surface px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-fg-subtle">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Role opportunity, project inquiry, etc."
                  className="mt-2 w-full rounded-xl border border-line bg-bg-surface px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-fg-subtle">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me a little about the opportunity or project..."
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-bg-surface px-4 py-3 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Thank you — your message has been sent through Netlify Forms.</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent/90"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </MagneticButton>
                <span className="font-mono text-[11px] text-fg-subtle">
                  Powered by Netlify Forms
                </span>
              </div>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

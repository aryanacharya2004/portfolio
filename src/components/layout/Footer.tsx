import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { AAMonogram } from '@/components/common/AAMonogram';
import { profile } from '@/data/profile';
import { socials } from '@/data/socials';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (id: string) => {
    switch (id) {
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <footer className="border-t border-line bg-bg-secondary">
      <div className="section-container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-start">
          {/* Brand Signature */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AAMonogram size={40} />
              <div>
                <p className="font-display text-lg font-semibold text-fg">{profile.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                  {profile.tagline}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-fg-muted">
              Building dependable web platforms and testing workflows with clarity, maintainable
              architecture, and attention to real-world requirements.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-fg-muted">
              <li>
                <Link to="/#about" className="link-underline hover:text-fg">
                  About
                </Link>
              </li>
              <li>
                <Link to="/#experience" className="link-underline hover:text-fg">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/projects" className="link-underline hover:text-fg">
                  All Projects
                </Link>
              </li>
              <li>
                <Link to="/tools" className="link-underline hover:text-fg">
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link to="/writing" className="link-underline hover:text-fg">
                  Technical Articles
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-fg-muted">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target={s.id === 'email' ? undefined : '_blank'}
                    rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="link-underline hover:text-fg"
                  >
                    {getSocialIcon(s.id)}
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-2 rounded-xl border border-line bg-bg-surface px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-fg-muted transition-all hover:border-accent-secondary hover:text-fg"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 text-accent-secondary" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Designed & engineered with React, TypeScript, Motion, GSAP & Three.js
          </p>
        </div>
      </div>
    </footer>
  );
};

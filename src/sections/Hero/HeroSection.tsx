import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download, Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { profile } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import { useIsDesktop, useReducedMotion } from '@/hooks/useReducedMotion';
import { MagneticButton } from '@/components/animations/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

const HEADLINE_WORDS = [
  'I',
  'build',
  'software',
  'that',
  'works,',
  'scales',
  'and',
  'makes',
  'a',
  'difference.',
];

export const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const isDesktop = useIsDesktop(1024);
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (visualRef.current) {
        gsap.to(visualRef.current, {
          yPercent: 14,
          scale: 0.94,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
      {/* Subtle architectural grid & ambient atmospheric glow */}
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-[0.32]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-[120px] animate-ambient"
        style={{ background: 'radial-gradient(circle, var(--color-accent), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-12%] right-[-8%] h-[460px] w-[460px] rounded-full opacity-15 blur-[110px] animate-ambient"
        style={{ background: 'radial-gradient(circle, var(--color-accent-secondary), transparent 70%)', animationDelay: '-6s' }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.22fr_0.95fr] lg:gap-8">
        {/* Left Editorial Column */}
        <div ref={contentRef} className="flex flex-col items-start">
          {/* Status line */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-accent-secondary" />
            <span>{profile.availability}</span>
          </motion.div>

          {/* Identity */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl"
          >
            {profile.name}
          </motion.p>

          {/* Headline — word-by-word masked stagger */}
          <h1 className="mt-4 max-w-3xl font-display text-hero font-bold text-fg">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.24em] pb-1">
                <motion.span
                  className={
                    word === 'works,' || word === 'scales'
                      ? 'inline-block text-fg'
                      : word === 'difference.'
                        ? 'inline-block text-accent-secondary'
                        : 'inline-block'
                  }
                  initial={reduced ? false : { y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.18 + idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting discipline line */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-accent-secondary"
          >
            {profile.heroSubheadline}
          </motion.p>

          {/* Concise intro */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-[17px]"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:bg-accent/90"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('resume')}
              className="rounded-xl border border-line-strong bg-bg-surface px-5 py-3.5 text-sm font-medium text-fg hover:border-accent-secondary/60 hover:bg-bg-elevated"
            >
              <Download className="h-4 w-4 text-accent-secondary" />
              Resume
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="rounded-xl border border-line px-5 py-3.5 text-sm font-medium text-fg-muted hover:border-line-strong hover:text-fg"
            >
              Contact
            </MagneticButton>
          </motion.div>

          {/* Socials row */}
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.76 }}
            className="mt-9 flex flex-wrap items-center gap-5 border-t border-line pt-6 text-xs font-mono text-fg-muted"
          >
            <a
              href="https://www.linkedin.com/in/aryan-acharya/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-fg"
            >
              <Linkedin className="h-3.5 w-3.5 text-accent-secondary" />
              LinkedIn
            </a>
            <a
              href="https://github.com/aryanacharya2004"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-fg"
            >
              <Github className="h-3.5 w-3.5 text-accent-secondary" />
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline break-all hover:text-fg"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-accent-secondary" />
              {profile.email}
            </a>
          </motion.div>
        </div>

        {/* Right Interactive 3D Visual (lightweight CSS alternative on mobile) */}
        <div
          ref={visualRef}
          className="relative mx-auto flex h-[300px] w-full max-w-[520px] items-center justify-center sm:h-[380px] lg:h-[520px]"
        >
          {isDesktop && !reduced ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-44 w-44 rounded-full border border-line bg-bg-surface/40 animate-pulse" />
                </div>
              }
            >
              <HeroScene isDark={theme === 'dark'} />
            </Suspense>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
              <div
                className="h-56 w-56 rounded-full opacity-30 blur-3xl animate-ambient"
                style={{ background: 'radial-gradient(circle, var(--color-accent), transparent 70%)' }}
              />
              <svg viewBox="0 0 280 280" className="absolute h-64 w-64 text-line-strong">
                <circle cx="140" cy="140" r="108" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" fill="none" />
                <circle cx="140" cy="140" r="76" stroke="var(--color-accent)" strokeOpacity="0.65" strokeWidth="1.2" fill="none" />
                <ellipse cx="140" cy="140" rx="116" ry="44" transform="rotate(-24 140 140)" stroke="var(--color-accent-secondary)" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
                <polygon points="140,42 222,188 58,188" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" fill="none" />
                <circle cx="140" cy="140" r="6" fill="var(--color-accent-secondary)" />
              </svg>
            </div>
          )}

          {/* Subtle technical annotation */}
          <div className="pointer-events-none absolute bottom-4 right-2 hidden rounded-lg border border-line bg-bg-surface/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle backdrop-blur-md lg:block">
            WebGL · Interactive Mesh
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle transition-colors hover:text-fg sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-accent-secondary" />
        </motion.span>
      </motion.button>
    </section>
  );
};

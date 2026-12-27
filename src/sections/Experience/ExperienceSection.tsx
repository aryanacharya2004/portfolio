import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { experience } from '@/data/experience';
import type { ExperienceKind } from '@/types';
import { RevealBlock } from '@/components/animations/RevealText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger);

const KIND_STYLE: Record<ExperienceKind, string> = {
  Employment: 'border-accent/40 text-accent bg-accent/10',
  Internship: 'border-accent-secondary/40 text-accent-secondary bg-accent-secondary/10',
  Training: 'border-amber-400/40 text-amber-400 bg-amber-400/10',
  Independent: 'border-line-strong text-fg-muted bg-bg-elevated',
};

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(experience[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-line bg-bg-secondary py-24 lg:py-32"
    >
      <div className="section-container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
              02 / Career Timeline
            </p>
            <h2 className="mt-4 font-display text-section font-bold text-fg">
              Experience & Trajectory
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-fg-muted">
              Employment, internships, and independent builds clearly separated — click any entry to
              inspect responsibilities, tools, and contributions.
            </p>
          </RevealBlock>
        </div>

        {/* Timeline */}
        <div className="relative pl-7 sm:pl-10">
          {/* Base rail */}
          <div
            className="absolute bottom-2 left-[10px] top-2 w-[1.5px] bg-line sm:left-[14px]"
            aria-hidden="true"
          />
          {/* Scroll-animated progress rail */}
          <div
            ref={lineRef}
            className="absolute bottom-2 left-[10px] top-2 w-[1.5px] origin-top bg-gradient-to-b from-accent via-accent-secondary to-accent sm:left-[14px]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {experience.map((item) => {
              const isOpen = expandedId === item.id;

              return (
                <div key={item.id} className="relative">
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 transition-colors sm:-left-[30px]',
                      isOpen
                        ? 'border-accent-secondary bg-bg shadow-[0_0_0_4px_rgba(34,211,238,0.16)]'
                        : 'border-line-strong bg-bg-surface'
                    )}
                  />

                  <div
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-colors duration-300',
                      isOpen
                        ? 'border-line-strong bg-bg-surface'
                        : 'border-line bg-bg hover:border-line-strong'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-7"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={cn(
                              'rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                              KIND_STYLE[item.kind]
                            )}
                          >
                            {item.kind}
                          </span>
                          <span className="font-mono text-xs text-fg-subtle">{item.period}</span>
                        </div>
                        <h3 className="break-words font-display text-lg font-semibold text-fg sm:text-2xl">
                          {item.organization}
                          <span className="font-normal text-fg-muted"> — {item.role}</span>
                        </h3>
                      </div>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-fg-muted transition-transform duration-300',
                          isOpen && 'rotate-180 text-accent-secondary'
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-6 border-t border-line px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
                            <p className="max-w-3xl text-sm leading-relaxed text-fg-muted sm:text-base">
                              {item.summary}
                            </p>

                            <div className="grid gap-6 md:grid-cols-2">
                              <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                                  Key Responsibilities
                                </p>
                                <ul className="mt-3 space-y-2 text-sm text-fg-muted">
                                  {item.responsibilities.map((r, i) => (
                                    <li key={i} className="flex gap-2.5">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-secondary" />
                                      <span>{r}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-5">
                                <div>
                                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                                    Projects & Contributions
                                  </p>
                                  <ul className="mt-3 space-y-1.5 text-sm text-fg">
                                    {item.projectsOrContributions.map((p, i) => (
                                      <li key={i} className="flex gap-2">
                                        <span className="text-accent">›</span>
                                        <span>{p}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div>
                                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                                    Key Learnings
                                  </p>
                                  <ul className="mt-2 space-y-1.5 text-sm text-fg-muted">
                                    {item.learnings.map((l, i) => (
                                      <li key={i}>{l}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-line bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

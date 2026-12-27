import React from 'react';
import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { education } from '@/data/education';
import { qualityPractices } from '@/data/certifications';
import { RevealBlock } from '@/components/animations/RevealText';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative border-t border-line bg-bg-secondary py-24 lg:py-32">
      <div className="section-container">
        <RevealBlock className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
            07 / Academic Background
          </p>
          <h2 className="mt-4 font-display text-section font-bold text-fg">
            Education & Quality Practices
          </h2>
        </RevealBlock>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Education column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-[0.16em] text-fg-subtle">
              <GraduationCap className="h-4 w-4 text-accent-secondary" />
              <span>Academic Qualifications</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {education.map((edu, idx) => (
                <RevealBlock key={edu.id} delay={idx * 0.06}>
                  <article className="rounded-2xl border border-line bg-bg p-6 sm:p-7 transition-colors hover:border-line-strong">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent-secondary">
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs font-medium text-fg-subtle">{edu.period}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-fg">{edu.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-fg-muted">{edu.institution}</p>
                    {edu.details && (
                      <p className="mt-3 text-sm leading-relaxed text-fg-subtle">{edu.details}</p>
                    )}
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Quality & Agile Practices column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-[0.16em] text-fg-subtle">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>Engineering & QA Practices</span>
            </div>

            <div className="space-y-4">
              {qualityPractices.map((practice, idx) => (
                <RevealBlock key={practice.id} delay={idx * 0.06}>
                  <article className="rounded-2xl border border-line bg-bg-surface p-6 transition-colors hover:border-line-strong">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {practice.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-fg">
                      {practice.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{practice.detail}</p>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

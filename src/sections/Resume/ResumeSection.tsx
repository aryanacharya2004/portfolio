import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { profile } from '@/data/profile';
import { RevealBlock } from '@/components/animations/RevealText';
import { MagneticButton } from '@/components/animations/MagneticButton';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="relative border-t border-line py-20 lg:py-24">
      <div className="section-container">
        <RevealBlock>
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-bg-surface p-7 sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--color-accent), transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr_auto] lg:items-center">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-secondary">
                  <FileText className="h-3.5 w-3.5" />
                  Curriculum Vitae
                </div>
                <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
                  Resume & Full Career Summary
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
                  Download or preview my latest resume covering my SDET work at Wipro across two HP
                  client projects, full-stack development at OIMS IT, internship at BCS, and
                  academic background.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-line-strong bg-bg px-5 py-3.5 text-sm font-medium text-fg hover:border-accent-secondary"
                >
                  <ExternalLink className="h-4 w-4 text-accent-secondary" />
                  Preview PDF
                </MagneticButton>
                <MagneticButton
                  href={profile.resumePath}
                  download="Aryan-Acharya-Resume.pdf"
                  className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent/90"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </MagneticButton>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

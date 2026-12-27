import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { testingHighlights } from '@/data/skills';
import { TestingWorkflow } from '@/components/architecture/TestingWorkflow';
import { RevealBlock } from '@/components/animations/RevealText';

export const TestingSection: React.FC = () => {
  return (
    <section id="testing" className="relative border-t border-line py-24 lg:py-32">
      <div className="section-container">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
              06 / SDET & Quality Engineering
            </p>
            <h2 className="mt-4 font-display text-section font-bold text-fg">
              Building Software That Survives Real Use
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              Combining developer intuition with structured QA discipline lets me spot edge cases
              early, design reliable test coverage, and write clearer defect reports that speed up
              resolution.
            </p>
          </RevealBlock>
        </div>

        {/* Interactive 6-stage testing workflow */}
        <RevealBlock>
          <TestingWorkflow />
        </RevealBlock>

        {/* Capabilities strip */}
        <RevealBlock delay={0.12} className="mt-10 rounded-2xl border border-line bg-bg-secondary p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-accent-secondary" />
              <h3 className="font-display text-lg font-semibold text-fg">
                Testing Focus Areas & Tooling
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
              Manual · API · Automation
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {testingHighlights.capabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-lg border border-line bg-bg-surface px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent-secondary/50 hover:text-fg"
              >
                {cap}
              </span>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-fg-subtle">
            {testingHighlights.workflowNote}
          </p>
        </RevealBlock>
      </div>
    </section>
  );
};

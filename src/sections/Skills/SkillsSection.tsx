import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillCategories } from '@/data/skills';
import type { SkillProficiencyStage } from '@/types';
import { RevealBlock } from '@/components/animations/RevealText';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { cn } from '@/utils/cn';

const STAGE_META: Record<SkillProficiencyStage, { label: string; dot: string; text: string }> = {
  Production: {
    label: 'Production Experience',
    dot: 'bg-accent-secondary',
    text: 'text-accent-secondary',
  },
  Project: {
    label: 'Project Experience',
    dot: 'bg-accent',
    text: 'text-accent',
  },
  Practicing: {
    label: 'Practicing / Learning',
    dot: 'bg-fg-subtle',
    text: 'text-fg-subtle',
  },
};

export const SkillsSection: React.FC = () => {
  const [activeCat, setActiveCat] = useState<string>(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === activeCat) ?? skillCategories[0];

  return (
    <section id="skills" className="relative border-t border-line py-24 lg:py-32">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
              03 / Technical Ecosystem
            </p>
            <h2 className="mt-4 font-display text-section font-bold text-fg">
              Tools, Languages & Stack
            </h2>
          </RevealBlock>

          {/* Honest legend instead of fake percentages */}
          <RevealBlock delay={0.1}>
            <div className="flex flex-wrap items-center gap-4 text-xs text-fg-muted">
              {(Object.keys(STAGE_META) as SkillProficiencyStage[]).map((stage) => (
                <span key={stage} className="inline-flex items-center gap-2 font-mono text-[11px]">
                  <span className={cn('h-2 w-2 rounded-full', STAGE_META[stage].dot)} />
                  {STAGE_META[stage].label}
                </span>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Category explorer */}
        <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:items-start">
          {/* Tab rail */}
          <div
            role="tablist"
            aria-label="Technical skill categories"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {skillCategories.map((cat, idx) => {
              const isActive = cat.id === activeCat;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat.id)}
                  className={cn(
                    'relative flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 lg:w-full',
                    isActive
                      ? 'border-line-strong bg-bg-surface text-fg'
                      : 'border-transparent text-fg-muted hover:border-line hover:bg-bg-secondary hover:text-fg'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-fg-subtle">0{idx + 1}</span>
                    <span className="font-display text-sm font-semibold whitespace-nowrap">
                      {cat.title}
                    </span>
                  </span>
                  <span className="hidden font-mono text-[11px] text-fg-subtle lg:inline">
                    {cat.items.length}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="skills-tab-indicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-secondary lg:bottom-3 lg:left-0 lg:right-auto lg:top-3 lg:h-auto lg:w-[2px]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div className="min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="border-b border-line pb-5">
                  <h3 className="font-display text-2xl font-semibold text-fg">{current.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
                    {current.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {current.items.map((skill) => {
                    const meta = STAGE_META[skill.stage];
                    return (
                      <SpotlightCard key={skill.name} className="p-5">
                        <div className="relative z-10 flex items-start justify-between gap-3">
                          <h4 className="font-display text-base font-semibold text-fg">
                            {skill.name}
                          </h4>
                          <span
                            className={cn(
                              'inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider',
                              meta.text
                            )}
                          >
                            <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} />
                            {skill.stage}
                          </span>
                        </div>
                        {skill.note && (
                          <p className="relative z-10 mt-2 text-xs leading-relaxed text-fg-muted">
                            {skill.note}
                          </p>
                        )}
                      </SpotlightCard>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

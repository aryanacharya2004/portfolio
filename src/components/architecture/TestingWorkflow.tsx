import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  ClipboardList,
  Code2,
  Play,
  BarChart3,
  Bug,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface WorkflowStep {
  id: string;
  step: string;
  title: string;
  short: string;
  detail: string;
  artifacts: string[];
  icon: React.FC<{ className?: string }>;
}

const STEPS: WorkflowStep[] = [
  {
    id: 'requirements',
    step: '01',
    title: 'Requirements & Risk Review',
    short: 'Analyze specs & edge cases',
    detail:
      'Break down business requirements, user roles, validation rules, and high-risk flows before writing a single test or line of code.',
    artifacts: ['Acceptance Criteria', 'Role Matrix', 'Boundary Analysis'],
    icon: FileText,
  },
  {
    id: 'test-design',
    step: '02',
    title: 'Test Case Design',
    short: 'Positive, negative & API checks',
    detail:
      'Draft structured manual and regression test scenarios covering functional paths, form validation, error states, and API status codes.',
    artifacts: ['Test Suites', 'Preconditions', 'Expected Results'],
    icon: ClipboardList,
  },
  {
    id: 'automation',
    step: '03',
    title: 'Automation Authoring',
    short: 'POM & modular test scripts',
    detail:
      'Translate repetitive regression flows into maintainable automated scripts using Page Object Model patterns with clean locators and reusable helpers.',
    artifacts: ['Page Objects', 'Step Definitions', 'Test Data Fixtures'],
    icon: Code2,
  },
  {
    id: 'execution',
    step: '04',
    title: 'Execution & Validation',
    short: 'UI, regression & API runs',
    detail:
      'Run test suites across core user journeys and verify backend responses, database state consistency, and responsive layouts.',
    artifacts: ['Functional Runs', 'Regression Packs', 'API Collections'],
    icon: Play,
  },
  {
    id: 'reporting',
    step: '05',
    title: 'Reporting & Triage',
    short: 'Clear pass/fail evidence',
    detail:
      'Summarize execution outcomes with reproducible logs, screenshots, and severity ratings so teams can prioritize fixes quickly.',
    artifacts: ['Run Reports', 'Failure Logs', 'Severity Tags'],
    icon: BarChart3,
  },
  {
    id: 'resolution',
    step: '06',
    title: 'Defect Lifecycle & Retest',
    short: 'Verify fixes & prevent drift',
    detail:
      'Track defects with clear reproduction steps, collaborate with developers on root causes, retest patches, and lock fixes into regression suites.',
    artifacts: ['Bug Reports', 'Retest Notes', 'Regression Updates'],
    icon: Bug,
  },
];

export const TestingWorkflow: React.FC = () => {
  const [activeId, setActiveId] = useState(STEPS[0].id);
  const active = STEPS.find((s) => s.id === activeId) ?? STEPS[0];

  return (
    <div className="space-y-6">
      {/* Interactive step strip */}
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = step.id === activeId;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveId(step.id)}
              aria-pressed={isActive}
              className={cn(
                'group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200',
                isActive
                  ? 'border-accent bg-bg-elevated shadow-soft'
                  : 'border-line bg-bg-surface hover:border-line-strong'
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={cn(
                    'font-mono text-[11px] font-medium',
                    isActive ? 'text-accent-secondary' : 'text-fg-subtle'
                  )}
                >
                  {step.step}
                </span>
                <Icon
                  className={cn(
                    'h-4 w-4 transition-colors',
                    isActive ? 'text-accent' : 'text-fg-muted group-hover:text-fg'
                  )}
                />
              </div>
              <span className="mt-3 font-display text-sm font-semibold leading-snug text-fg">
                {step.title}
              </span>
              <span className="mt-1 text-xs text-fg-subtle">{step.short}</span>

              {index < STEPS.length - 1 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-fg-subtle lg:block z-10"
                  aria-hidden="true"
                />
              )}

              {isActive && (
                <motion.div
                  layoutId="workflow-active-bar"
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected stage detail */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid gap-6 rounded-2xl border border-line bg-bg-surface p-6 sm:grid-cols-[1.6fr_1fr] sm:p-8"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary">
            Stage {active.step} — Quality Pipeline
          </p>
          <h4 className="mt-2 font-display text-2xl font-semibold text-fg">{active.title}</h4>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
            {active.detail}
          </p>
        </div>

        <div className="flex flex-col justify-center gap-2.5 border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
            Key Outputs
          </span>
          {active.artifacts.map((artifact) => (
            <div key={artifact} className="flex items-center gap-2 text-sm text-fg">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-secondary" />
              <span>{artifact}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

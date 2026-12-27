import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Wrench, BookOpen } from 'lucide-react';
import { projects, projectCategories } from '@/data/projects';
import { BrowserMockup } from '@/components/projects/BrowserMockup';
import { RevealBlock } from '@/components/animations/RevealText';
import { cn } from '@/utils/cn';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const telemedicine = projects.find((p) => p.slug === 'oims-telemedicine')!;
  const otherProjects = useMemo(() => {
    const rest = projects.filter((p) => p.slug !== 'oims-telemedicine');
    if (filter === 'All') return rest.slice(0, 5);
    if (filter === 'OIMS Projects') return rest.filter((p) => p.isOims);
    return rest.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="relative border-t border-line bg-bg py-24 lg:py-32">
      <div className="section-container">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
              04 / Selected Work
            </p>
            <h2 className="mt-4 font-display text-section font-bold text-fg">
              Real-World Projects & Case Studies
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.1}>
            <Link
              to="/projects"
              className="link-underline font-mono text-xs uppercase tracking-[0.18em] text-fg-muted hover:text-accent-secondary"
            >
              View All {projects.length} Projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </RevealBlock>
        </div>

        {/* Hero Featured Case Study: Telemedicine Platform */}
        <RevealBlock>
          <article className="group grid gap-6 overflow-hidden rounded-3xl border border-line-strong bg-bg-secondary p-4 sm:gap-8 sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12 lg:p-12">
            {/* Browser Mockup */}
            <div className="perspective-1200">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrowserMockup
                  url={telemedicine.liveUrl}
                  title={telemedicine.title}
                  imageSrc={telemedicine.screenshots.desktop}
                  mobileImageSrc={telemedicine.screenshots.mobile}
                  alt={telemedicine.screenshots.alt}
                  category="Featured OIMS Case Study"
                  accentColor={telemedicine.accentColor}
                  isLiveCapture={telemedicine.screenshots.isLiveCapture}
                  showMobile
                />
              </motion.div>
            </div>

            {/* Editorial Narrative */}
            <div className="flex flex-col items-start space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-accent-secondary">Featured Case Study</span>
                <span className="text-fg-subtle">·</span>
                <span className="text-fg-muted">{telemedicine.organization}</span>
                <span className="text-fg-subtle">·</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {telemedicine.status}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold leading-tight text-fg sm:text-3xl lg:text-[2.1rem]">
                {telemedicine.title}
              </h3>

              <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
                {telemedicine.summary}
              </p>

              <p className="text-xs leading-relaxed text-fg-subtle">
                Includes an interactive system architecture diagram, key feature breakdown, role
                overview, and live website preview.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {telemedicine.techStack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/projects/${telemedicine.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  Read Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {telemedicine.liveUrl && (
                  <a
                    href={telemedicine.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-bg-surface px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-accent-secondary"
                  >
                    Live Site
                    <ExternalLink className="h-3.5 w-3.5 text-accent-secondary" />
                  </a>
                )}
              </div>
            </div>
          </article>
        </RevealBlock>

        {/* Filter bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  'rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  filter === cat
                    ? 'border-accent-secondary bg-accent-secondary/10 text-accent-secondary'
                    : 'border-transparent text-fg-muted hover:border-line hover:text-fg'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-fg-subtle">
            Showing {otherProjects.length} case {otherProjects.length === 1 ? 'study' : 'studies'}
          </span>
        </div>

        {/* Varied Editorial Project Rows (alternating horizontal splits) */}
        <div className="mt-12 space-y-12">
          {otherProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <RevealBlock key={project.slug} delay={0.05}>
                <article
                  className={cn(
                    'group grid gap-8 border-b border-line pb-12 lg:grid-cols-2 lg:items-center lg:gap-12',
                    reversed && 'lg:[&>*:first-child]:order-2'
                  )}
                >
                  <div>
                    <BrowserMockup
                      url={project.liveUrl}
                      title={project.shortTitle}
                      imageSrc={project.screenshots.desktop}
                      alt={project.screenshots.alt}
                      category={project.category}
                      accentColor={project.accentColor}
                      isLiveCapture={project.screenshots.isLiveCapture}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-fg-subtle">
                        {String(idx + 2).padStart(2, '0')}
                      </span>
                      <span className="text-accent-secondary">{project.category}</span>
                      {project.isOims && (
                        <span className="rounded border border-accent/35 bg-accent/10 px-1.5 py-0.5 text-[10px] text-accent">
                          OIMS
                        </span>
                      )}
                      <span className="text-fg-subtle">· {project.status}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-fg transition-colors group-hover:text-accent-secondary sm:text-[1.75rem]">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-fg-muted sm:text-[15px]">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="link-underline text-fg hover:text-accent-secondary"
                      >
                        Case Study
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-fg-muted hover:text-fg"
                        >
                          Visit Live
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* Companion archive links: Tools & Technical Writing preserved from original portfolio */}
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Link
            to="/tools"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-bg-secondary p-6 transition-colors hover:border-accent-secondary/50"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-secondary">
                <Wrench className="h-3.5 w-3.5" />
                Preserved Utilities
              </div>
              <h3 className="font-display text-lg font-semibold text-fg">
                4 Browser Developer Tools
              </h3>
              <p className="text-xs leading-relaxed text-fg-muted">
                Live HTML/CSS/JS Editor, Image Converter, Image Resizer, and Complexity Estimator.
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary" />
          </Link>

          <Link
            to="/writing"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-bg-secondary p-6 transition-colors hover:border-accent/50"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <BookOpen className="h-3.5 w-3.5" />
                Preserved Blog Index
              </div>
              <h3 className="font-display text-lg font-semibold text-fg">
                8 Technical Articles
              </h3>
              <p className="text-xs leading-relaxed text-fg-muted">
                Guides on CodeIgniter MVC, custom libraries, pagination, multiple databases, and Canvas tools.
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </Link>
        </div>
      </div>
    </section>
  );
};

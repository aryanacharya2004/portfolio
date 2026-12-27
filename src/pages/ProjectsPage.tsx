import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { projects, projectCategories } from '@/data/projects';
import { BrowserMockup } from '@/components/projects/BrowserMockup';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/utils/cn';

export const ProjectsPage: React.FC = () => {
  useDocumentMeta({
    title: 'All Projects — Aryan Acharya',
    description:
      'Complete catalog of healthcare, telemedicine, medical education, institutional, and personal software projects developed by Aryan Acharya.',
    canonical: 'https://aryanacharya.netlify.app/projects',
  });

  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat =
        filter === 'All'
          ? true
          : filter === 'OIMS Projects'
            ? p.isOims
            : p.category === filter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [filter, query]);

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="section-container space-y-10">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-muted hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <h1 className="font-display text-section font-bold text-fg">All Projects</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
            Every live OIMS healthcare and education project alongside internship and personal
            builds preserved from my previous portfolio. Select any project for the full case study.
          </p>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-line pb-5">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  'rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  filter === cat
                    ? 'border-accent-secondary bg-accent-secondary/10 text-accent-secondary'
                    : 'border-line bg-bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-line bg-bg-surface py-2.5 pl-10 pr-4 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col gap-5 rounded-3xl border border-line bg-bg-secondary p-5 transition-colors hover:border-line-strong sm:p-6"
            >
              <BrowserMockup
                url={project.liveUrl}
                title={project.shortTitle}
                imageSrc={project.screenshots.desktop}
                alt={project.screenshots.alt}
                category={project.category}
                accentColor={project.accentColor}
                isLiveCapture={project.screenshots.isLiveCapture}
              />

              <div className="flex flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="text-accent-secondary">{project.category}</span>
                  {project.isOims && (
                    <span className="rounded border border-accent/35 bg-accent/10 px-1.5 py-0.5 text-[10px] text-accent">
                      OIMS
                    </span>
                  )}
                  <span className="text-fg-subtle">· {project.status}</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-fg group-hover:text-accent-secondary transition-colors">
                  <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                </h2>

                <p className="text-sm leading-relaxed text-fg-muted">{project.summary}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[10px] text-fg-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-line pt-4 text-sm font-medium">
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
                      Live Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-line bg-bg-secondary p-12 text-center text-sm text-fg-subtle">
            No projects matched your current filter or search.
          </div>
        )}
      </div>
    </main>
  );
};

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { projects } from '@/data/projects';
import { BrowserMockup } from '@/components/projects/BrowserMockup';
import { ArchitectureDiagram } from '@/components/architecture/ArchitectureDiagram';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  useDocumentMeta({
    title: project ? `${project.title} — Case Study | Aryan Acharya` : 'Project Not Found',
    description: project?.summary,
    canonical: project ? `https://aryanacharya.netlify.app/projects/${project.slug}` : undefined,
  });

  if (!project) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6 pt-28">
        <div className="text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-secondary">404</p>
          <h1 className="font-display text-3xl font-bold text-fg">Case study not found</h1>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse All Projects
          </Link>
        </div>
      </main>
    );
  }

  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="section-container space-y-16">
        {/* Top Breadcrumb + Hero */}
        <div className="space-y-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-muted hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Projects
          </Link>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-accent-secondary">{project.category}</span>
                {project.isOims && (
                  <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] text-accent">
                    OIMS Project
                  </span>
                )}
                <span className="text-fg-subtle">· {project.status}</span>
              </div>
              <h1 className="font-display text-section font-bold text-fg leading-tight">
                {project.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent/90"
                >
                  Open Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-bg-surface px-4 py-3 text-sm font-medium text-fg hover:border-accent-secondary"
                >
                  GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-1 gap-5 border-y border-line py-6 min-[420px]:grid-cols-2 md:grid-cols-4 md:gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                Role
              </p>
              <p className="mt-1.5 text-sm font-medium text-fg">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                Organization
              </p>
              <p className="mt-1.5 text-sm font-medium text-fg">
                {project.organization || 'Independent'}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                Category
              </p>
              <p className="mt-1.5 text-sm font-medium text-fg">{project.category}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                Status
              </p>
              <p className="mt-1.5 text-sm font-medium text-accent-secondary">{project.status}</p>
            </div>
          </div>

          {/* Browser Mockup Preview */}
          <div className="space-y-3">
            <BrowserMockup
              url={project.liveUrl}
              title={project.title}
              imageSrc={project.screenshots.desktop}
              mobileImageSrc={project.screenshots.mobile}
              alt={project.screenshots.alt}
              category={project.category}
              accentColor={project.accentColor}
              isLiveCapture={project.screenshots.isLiveCapture}
              showMobile={Boolean(project.screenshots.mobile)}
            />
            <p className="font-mono text-[11px] text-fg-subtle">{project.screenshots.caption}</p>
          </div>
        </div>

        {/* Problem / Objectives / Solution */}
        <div className="grid gap-10 lg:grid-cols-3 border-t border-line pt-12">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-secondary">
              Overview
            </p>
            <p className="text-sm leading-relaxed text-fg-muted">{project.overview}</p>
          </div>
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-secondary">
              Business Problem
            </p>
            <p className="text-sm leading-relaxed text-fg-muted">{project.businessProblem}</p>
          </div>
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-secondary">
              Solution Delivered
            </p>
            <p className="text-sm leading-relaxed text-fg-muted">{project.solution}</p>
          </div>
        </div>

        {/* Objectives & Responsibilities */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-bg-secondary p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-semibold text-fg">Project Objectives</h2>
            <ul className="space-y-2.5 text-sm text-fg-muted">
              {project.objectives.map((obj, i) => (
                <li key={i} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-bg-secondary p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-semibold text-fg">Role & Responsibilities</h2>
            <ul className="space-y-2.5 text-sm text-fg-muted">
              {project.responsibilities.map((r, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Features breakdown */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-fg">Key Features & Modules</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-line bg-bg-surface p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-fg">{feat.title}</h3>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-secondary mt-0.5" />
                </div>
                <p className="text-sm leading-relaxed text-fg-muted">{feat.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Diagram (where present) */}
        {project.architecture && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-fg">System Architecture</h2>
            <ArchitectureDiagram
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
              summary={project.architecture.summary}
            />
          </div>
        )}

        {/* Tech Stack & Challenges */}
        <div className="grid gap-8 md:grid-cols-2 border-t border-line pt-12">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-fg">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-bg-surface px-3 py-1.5 font-mono text-xs text-fg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-fg">Development Considerations</h2>
            <ul className="space-y-2 text-sm leading-relaxed text-fg-muted">
              {project.challenges.map((c, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-secondary" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next / Previous Navigation */}
        <div className="flex flex-col justify-between gap-4 border-t border-line pt-10 sm:flex-row">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group inline-flex items-center gap-3 text-sm text-fg-muted hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 text-accent-secondary" />
              <span>
                <span className="block font-mono text-[10px] uppercase text-fg-subtle">Previous</span>
                <span className="font-display font-semibold text-fg">{prevProject.shortTitle}</span>
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center justify-end gap-3 text-right text-sm text-fg-muted hover:text-fg"
            >
              <span>
                <span className="block font-mono text-[10px] uppercase text-fg-subtle">Next Case Study</span>
                <span className="font-display font-semibold text-fg">{nextProject.shortTitle}</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-accent-secondary" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
};

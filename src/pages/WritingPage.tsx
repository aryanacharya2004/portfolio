import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Search } from 'lucide-react';
import { blogArticles } from '@/data/blogs';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/utils/cn';

const CATEGORIES = ['All', 'Backend & PHP', 'Databases', 'Frontend Tools'];

export const WritingPage: React.FC = () => {
  useDocumentMeta({
    title: 'Technical Writing — Aryan Acharya',
    description:
      'Eight technical articles written by Aryan Acharya covering CodeIgniter, PHP MVC patterns, pagination, multiple databases, and JavaScript browser tools.',
    canonical: 'https://aryanacharya.netlify.app/writing',
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return blogArticles.filter((article) => {
      const matchCat = category === 'All' || article.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, category]);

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
          <h1 className="font-display text-section font-bold text-fg">Technical Writing Archive</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
            Preserved index of the {blogArticles.length} technical articles originally published on
            my portfolio covering CodeIgniter MVC, SQL pagination, multi-database patterns, and
            client-side browser utilities.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors',
                  category === cat
                    ? 'border-accent-secondary bg-accent-secondary/10 text-accent-secondary'
                    : 'border-line bg-bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full rounded-xl border border-line bg-bg-surface py-2.5 pl-10 pr-4 text-sm text-fg placeholder:text-fg-subtle focus:border-accent-secondary focus:outline-none"
            />
          </div>
        </div>

        {/* Articles list */}
        <div className="divide-y divide-line rounded-3xl border border-line bg-bg-secondary">
          {filtered.map((article, idx) => (
            <article key={article.id} className="grid gap-4 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:p-8">
              <span className="font-mono text-xs text-fg-subtle pt-1">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-fg-subtle">
                  <span className="text-accent-secondary">{article.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {article.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-fg">{article.title}</h2>
                <p className="max-w-2xl text-sm leading-relaxed text-fg-muted">{article.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="font-mono text-[11px] text-fg-subtle sm:text-right">
                Archived: {article.originalFile}
              </span>
            </article>
          ))}

          {filtered.length === 0 && (
            <p className="p-10 text-center text-sm text-fg-subtle">
              No articles matched your search query.
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

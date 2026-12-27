import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export const NotFoundPage: React.FC = () => {
  useDocumentMeta({
    title: 'Page Not Found — Aryan Acharya',
  });

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-6 pt-24">
      <div className="max-w-md text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-secondary">
          Error 404
        </p>
        <h1 className="font-display text-5xl font-bold text-fg">Page not found</h1>
        <p className="text-sm leading-relaxed text-fg-muted">
          The page you are looking for does not exist or may have moved. Head back to explore my
          projects and experience.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent/90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

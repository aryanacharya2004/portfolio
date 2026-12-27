import React, { useState } from 'react';
import { ExternalLink, Lock, Globe } from 'lucide-react';
import { cn } from '@/utils/cn';

interface BrowserMockupProps {
  url?: string;
  title: string;
  imageSrc?: string;
  mobileImageSrc?: string;
  alt: string;
  category?: string;
  accentColor?: string;
  className?: string;
  showMobile?: boolean;
  isLiveCapture?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  url,
  title,
  imageSrc,
  mobileImageSrc,
  alt,
  category,
  accentColor = '#7C5CFC',
  className = '',
  showMobile = false,
  isLiveCapture = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [mobileError, setMobileError] = useState(false);

  const displayUrl = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : title.toLowerCase().replace(/\s+/g, '-') + '.local';

  return (
    <div className={cn('relative w-full', className)}>
      {/* Desktop Browser Shell */}
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-bg-secondary shadow-elevated">
        {/* Window Chrome */}
        <div className="flex items-center gap-3 border-b border-line bg-bg-surface px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-fg/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-fg/10" />
          </div>
          <div className="mx-auto flex max-w-md flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-bg-secondary px-3 py-1 text-[11px] font-mono text-fg-muted">
            <Lock className="h-3 w-3 text-accent-secondary shrink-0" />
            <span className="truncate">{displayUrl}</span>
          </div>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live website`}
              className="text-fg-muted transition-colors hover:text-accent-secondary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Globe className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          )}
        </div>

        {/* Viewport Content */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg">
          {imageSrc && !imgError ? (
            <img
              src={imageSrc}
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-bg-secondary p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-25 blur-3xl"
                style={{ background: accentColor }}
              />
              <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
                  {category || 'Production System'}
                </span>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
              </div>
              <div className="relative z-10 space-y-3">
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-fg leading-tight max-w-md">
                  {title}
                </h4>
                <p className="text-xs font-mono text-fg-muted">{displayUrl}</p>
                <p className="text-xs text-fg-subtle max-w-sm">
                  Live preview unavailable in offline mode — visit the live URL to inspect the deployed interface.
                </p>
              </div>
              <div className="relative z-10 grid grid-cols-3 gap-2 opacity-60">
                <div className="h-10 rounded-lg border border-line bg-bg-surface" />
                <div className="h-10 rounded-lg border border-line bg-bg-surface" />
                <div className="h-10 rounded-lg border border-line bg-bg-surface" />
              </div>
            </div>
          )}

          {imageSrc && !imgError && isLiveCapture && (
            <span className="absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
              Live Site Capture
            </span>
          )}
        </div>
      </div>

      {/* Optional Mobile Frame Overlay */}
      {showMobile && mobileImageSrc && !mobileError && (
        <div className="hidden md:block absolute -bottom-6 -right-4 w-[24%] min-w-[120px] max-w-[180px] overflow-hidden rounded-[1.4rem] border-[3px] border-bg-surface bg-bg shadow-elevated ring-1 ring-line-strong">
          <div className="flex justify-center bg-bg-surface py-1.5">
            <span className="h-1 w-8 rounded-full bg-line-strong" />
          </div>
          <div className="aspect-[9/19] w-full overflow-hidden bg-bg">
            <img
              src={mobileImageSrc}
              alt={`${title} mobile view`}
              loading="lazy"
              decoding="async"
              onError={() => setMobileError(true)}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
};

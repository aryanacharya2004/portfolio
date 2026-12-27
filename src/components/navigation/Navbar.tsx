import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { AAMonogram } from '@/components/common/AAMonogram';
import { useTheme } from '@/context/ThemeContext';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'experience', label: 'Experience', hash: '#experience' },
  { id: 'skills', label: 'Skills', hash: '#skills' },
  { id: 'projects', label: 'Projects', hash: '#projects' },
  { id: 'education', label: 'Education', hash: '#education' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 220);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (hash: string) => {
    setMenuOpen(false);
    const id = hash.replace('#', '');
    if (isHome) {
      // Wait one frame for overflow lock to release cleanly before scrolling
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      navigate(`/${hash}`);
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-[75] transition-colors duration-200',
          scrolled ? 'nav-glass border-b border-line py-3' : 'bg-transparent py-4 sm:py-5'
        )}
      >
        <div className="section-container flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex min-w-0 items-center gap-2.5 text-fg sm:gap-3"
            aria-label="Aryan Acharya — Home"
          >
            <AAMonogram size={34} />
            <div className="flex flex-col leading-none">
              <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-fg">
                Aryan Acharya
              </span>
              <span className="mt-0.5 hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle sm:block">
                SDET · Full-Stack
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (isHome && activeId === item.id) ||
                (!isHome && item.id === 'projects' && location.pathname.startsWith('/projects'));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.hash)}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors',
                    isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-1 left-3 right-3 h-[1.5px] rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('#resume')}
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-surface px-3 py-2 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-bg-elevated"
            >
              <Download className="h-3.5 w-3.5 text-accent-secondary" />
              Resume
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg transition-colors hover:border-line-strong hover:bg-bg-elevated lg:h-9 lg:w-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 60, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Sun className="h-4 w-4 text-accent-secondary" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -60, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon className="h-4 w-4 text-accent" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg transition-colors hover:border-line-strong lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — rendered OUTSIDE <header> so backdrop-filter never clips position:fixed */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Solid backdrop scrim */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[94] bg-black/65 lg:hidden"
              aria-hidden="true"
            />

            {/* Opaque full-height slide-in panel */}
            <motion.aside
              id="mobile-nav-drawer"
              key="mobile-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: 'var(--color-bg)' }}
              className="fixed inset-y-0 right-0 z-[95] flex h-[100dvh] w-full flex-col border-l border-line shadow-2xl sm:max-w-sm lg:hidden"
            >
              {/* Drawer top bar */}
              <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
                <Link
                  to="/"
                  onClick={() => {
                    setMenuOpen(false);
                    if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2.5 text-fg"
                >
                  <AAMonogram size={32} animated={false} />
                  <span className="font-display text-sm font-semibold text-fg">Aryan Acharya</span>
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-4 w-4 text-accent-secondary" />
                    ) : (
                      <Moon className="h-4 w-4 text-accent" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable links area */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-5 py-4"
              >
                <div className="flex flex-col">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = isHome && activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.hash)}
                        className={cn(
                          'flex items-center justify-between border-b border-line py-3.5 text-left font-display text-xl font-medium transition-colors',
                          isActive ? 'text-accent-secondary' : 'text-fg hover:text-accent-secondary'
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-fg-subtle">0{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                    More Pages
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to="/projects"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg border border-line bg-bg-surface px-3.5 py-2 text-xs font-medium text-fg"
                    >
                      All Projects
                    </Link>
                    <Link
                      to="/tools"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg border border-line bg-bg-surface px-3.5 py-2 text-xs font-medium text-fg"
                    >
                      Web Tools
                    </Link>
                    <Link
                      to="/writing"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg border border-line bg-bg-surface px-3.5 py-2 text-xs font-medium text-fg"
                    >
                      Technical Writing
                    </Link>
                  </div>
                </div>
              </nav>

              {/* Drawer footer action */}
              <div className="shrink-0 border-t border-line bg-bg-secondary p-5">
                <button
                  type="button"
                  onClick={() => handleNavClick('#resume')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

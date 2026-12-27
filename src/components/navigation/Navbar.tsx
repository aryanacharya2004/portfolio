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
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (hash: string) => {
    setMenuOpen(false);
    const id = hash.replace('#', '');
    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/${hash}`);
    }
  };

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-[70] transition-all duration-300',
        scrolled ? 'nav-glass border-b border-line py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="section-container flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 text-fg"
          aria-label="Aryan Acharya — Home"
        >
          <AAMonogram size={36} />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-fg">
              Aryan Acharya
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
              Dev · SDET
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
        <div className="flex items-center gap-2">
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg transition-colors hover:border-line-strong hover:bg-bg-elevated"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-4 w-4 text-accent-secondary" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.18 }}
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg-surface text-fg lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[64px] z-[69] flex flex-col justify-between bg-bg/98 p-6 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 pt-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => handleNavClick(item.hash)}
                  className="flex items-center justify-between border-b border-line py-4 text-left font-display text-2xl font-medium text-fg transition-colors hover:text-accent-secondary"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-fg-subtle">0{idx + 1}</span>
                </motion.button>
              ))}
              <div className="mt-4 flex flex-wrap gap-3 pt-2">
                <Link
                  to="/projects"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-line bg-bg-surface px-4 py-2 text-sm text-fg"
                >
                  All Projects
                </Link>
                <Link
                  to="/tools"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-line bg-bg-surface px-4 py-2 text-sm text-fg"
                >
                  Web Tools
                </Link>
                <Link
                  to="/writing"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-line bg-bg-surface px-4 py-2 text-sm text-fg"
                >
                  Technical Writing
                </Link>
              </div>
            </nav>

            <div className="border-t border-line pt-4">
              <button
                type="button"
                onClick={() => handleNavClick('#resume')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Resume & Profile
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

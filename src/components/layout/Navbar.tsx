'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { cn } from '@/lib/utils';
import { SPRING_SNAPPY } from '@/lib/motion';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveId('about');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4">
        {/* Unified Floating Liquid-Glass Capsule Dock */}
        <nav
          aria-label="Primary navigation"
          className="studio-glass pointer-events-auto flex items-center gap-1.5 rounded-full px-2 py-1.5"
        >
          {/* Desktop navigation links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={cn(
                      'relative cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium tracking-tight transition-colors duration-150',
                      isActive
                        ? 'text-blue-700 dark:text-white'
                        : 'text-slate-600 hover:text-[#071224] dark:text-slate-300/90 dark:hover:text-white'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 -z-10 rounded-full border border-blue-500/25 bg-gradient-to-b from-blue-500/14 to-sky-400/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-sky-300/25 dark:from-sky-400/22 dark:to-blue-600/14 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-900/5 md:hidden dark:text-slate-300 dark:hover:bg-white/8"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {/* Subtle optical divider */}
          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-slate-900/10 dark:bg-sky-200/15"
          />

          {/* Search palette + Theme toggle */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search or jump to section"
              title="Search (⌘K / Ctrl+K)"
              className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-slate-900/8 bg-slate-900/[0.03] px-3 text-xs font-medium text-slate-600 transition-colors hover:border-blue-500/35 hover:bg-blue-500/8 hover:text-[#071224] dark:border-sky-200/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/35 dark:hover:bg-sky-400/10 dark:hover:text-white"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded bg-slate-900/6 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 sm:inline dark:bg-white/8 dark:text-slate-400">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle className="h-8 w-8 border-slate-900/8 bg-slate-900/[0.03] dark:border-sky-200/10 dark:bg-white/[0.04]" />
          </div>
        </nav>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={SPRING_SNAPPY}
              className="studio-glass pointer-events-auto mt-2 w-full max-w-xs rounded-2xl p-2 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(item.id)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-blue-500/10 text-blue-700 dark:bg-sky-400/15 dark:text-sky-200'
                            : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/5'
                        )}
                      >
                        {item.label}
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

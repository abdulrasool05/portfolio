'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FolderGit2,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';
import { modalBackdrop, modalPanel } from '@/lib/motion';

interface CommandAction {
  id: string;
  label: string;
  group: 'Navigation' | 'Actions' | 'Social';
  icon: ComponentType<{ className?: string }>;
  shortcut?: string;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      handleClose();
    };

    return [
      {
        id: 'nav-about',
        label: 'About',
        group: 'Navigation',
        icon: User,
        keywords: 'about home hero bio portrait education uottawa',
        run: () => jumpTo('about'),
      },
      {
        id: 'nav-experience',
        label: 'Experience',
        group: 'Navigation',
        icon: Briefcase,
        keywords: 'experience work coop kinaxis distillersr timeline',
        run: () => jumpTo('experience'),
      },
      {
        id: 'nav-projects',
        label: 'Projects',
        group: 'Navigation',
        icon: FolderGit2,
        keywords: 'projects hiking seg3102 hotels fpl transit',
        run: () => jumpTo('projects'),
      },
      {
        id: 'nav-skills',
        label: 'Skills',
        group: 'Navigation',
        icon: Code2,
        keywords: 'skills tech stack languages frameworks tools',
        run: () => jumpTo('skills'),
      },
      {
        id: 'action-copy-email',
        label: copied ? 'Email copied!' : `Copy email (${profile.email})`,
        group: 'Actions',
        icon: copied ? Check : Copy,
        shortcut: 'C',
        keywords: 'copy email contact address clipboard',
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            handleClose();
          }, 700);
        },
      },
      {
        id: 'action-theme',
        label:
          resolvedTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Actions',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        shortcut: 'T',
        keywords: 'theme dark light appearance mode toggle',
        run: () => {
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
          handleClose();
        },
      },
      {
        id: 'social-github',
        label: 'GitHub',
        group: 'Social',
        icon: GitHubIcon,
        keywords: 'github code repos abdulrasool05',
        run: () => {
          window.open(
            profile.socials.find((s) => s.id === 'github')?.href,
            '_blank',
            'noopener,noreferrer'
          );
          handleClose();
        },
      },
      {
        id: 'social-linkedin',
        label: 'LinkedIn',
        group: 'Social',
        icon: LinkedInIcon,
        keywords: 'linkedin network connect',
        run: () => {
          window.open(
            profile.socials.find((s) => s.id === 'linkedin')?.href,
            '_blank',
            'noopener,noreferrer'
          );
          handleClose();
        },
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copied, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(q) ||
        action.group.toLowerCase().includes(q) ||
        action.keywords.includes(q)
    );
  }, [actions, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[safeActiveIndex]) {
        event.preventDefault();
        filtered[safeActiveIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const groups = ['Navigation', 'Actions', 'Social'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search palette"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#050B16]/72 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-900/12 bg-white shadow-2xl shadow-blue-950/20 dark:border-sky-200/15 dark:bg-[#0B172C] dark:shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-slate-900/8 px-4 py-3.5 dark:border-sky-200/10">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a section or run an action..."
                className="w-full bg-transparent text-sm text-[#071224] placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <kbd className="hidden rounded-md border border-slate-900/10 bg-[#E2EEFC] px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 sm:inline-block dark:border-sky-200/15 dark:bg-[#0F203D] dark:text-slate-300">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-400">
                  No matching commands.
                </p>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((a) => a.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                        {group}
                      </div>
                      {items.map((action) => {
                        const globalIndex = filtered.findIndex(
                          (item) => item.id === action.id
                        );
                        const isActive = globalIndex === safeActiveIndex;
                        const Icon = action.icon;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={action.run}
                            className={cn(
                              'flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                              isActive
                                ? 'bg-blue-500/10 text-[#071224] dark:bg-sky-400/15 dark:text-white'
                                : 'text-slate-600 dark:text-slate-300'
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <Icon
                                className={cn(
                                  'h-4 w-4',
                                  isActive
                                    ? 'text-blue-600 dark:text-sky-400'
                                    : 'text-slate-400'
                                )}
                              />
                              <span className="font-medium">{action.label}</span>
                            </span>
                            {action.group === 'Social' ? (
                              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                            ) : action.shortcut ? (
                              <kbd className="rounded border border-slate-900/10 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-sky-200/15 dark:bg-[#050B16] dark:text-slate-400">
                                {action.shortcut}
                              </kbd>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

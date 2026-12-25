'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1900);
  };

  const githubUrl = profile.socials.find((s) => s.id === 'github')?.href;
  const linkedinUrl = profile.socials.find((s) => s.id === 'linkedin')?.href;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-slate-900/10 bg-[#E8F1FC] dark:border-sky-200/10 dark:bg-[#081224]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 pt-10 pb-24 sm:flex-row sm:py-10 sm:pl-44 xl:pl-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Get in touch
          </span>

          {/* One-click blur-morph Copy Email pill */}
          <motion.button
            type="button"
            onClick={handleCopy}
            whileTap={{ scale: 0.97 }}
            aria-label={copied ? 'Email copied to clipboard' : `Copy ${profile.email}`}
            className="studio-glass inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 font-mono text-xs text-[#071224] transition-colors hover:text-blue-600 dark:text-slate-100 dark:hover:text-sky-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied to clipboard</span>
                </motion.span>
              ) : (
                <motion.span
                  key="email"
                  initial={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.85, filter: 'blur(4px)' }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="inline-flex items-center gap-2"
                >
                  <Copy className="h-3.5 w-3.5 opacity-75" />
                  <span>{profile.email}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Direct mailto action icon */}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            title="Open in mail client"
            className="studio-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="studio-glass group/soc inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="hidden h-3 w-3 opacity-60 transition-transform duration-150 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 sm:inline" />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="studio-glass group/soc inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">LinkedIn</span>
              <ArrowUpRight className="hidden h-3 w-3 opacity-60 transition-transform duration-150 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 sm:inline" />
            </a>
          )}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="studio-glass ml-1 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}

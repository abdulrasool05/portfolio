'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';
import { SPRING_SNAPPY } from '@/lib/motion';

interface DockItemProps {
  mouseX: MotionValue<number>;
  label: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}

function DockIcon({ mouseX, label, href, onClick, children }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return Infinity;
    return val - (bounds.left + bounds.width / 2);
  });

  const rawScale = useTransform(distance, [-95, 0, 95], [1, 1.24, 1]);
  const scale = useSpring(rawScale, { mass: 0.1, stiffness: 220, damping: 16 });

  const className =
    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-blue-500/12 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 dark:text-slate-300 dark:hover:bg-sky-400/15 dark:hover:text-sky-300';

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border border-slate-900/10 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-medium whitespace-nowrap text-[#071224] shadow-md backdrop-blur-md dark:border-sky-200/15 dark:bg-[#0B172C]/95 dark:text-sky-200"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

export function FloatingSocialPill() {
  const [copied, setCopied] = useState(false);
  const mouseX = useMotionValue(Infinity);

  const githubUrl = profile.socials.find((s) => s.id === 'github')?.href;
  const linkedinUrl = profile.socials.find((s) => s.id === 'linkedin')?.href;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.aside
      aria-label="Contact links"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, ...SPRING_SNAPPY }}
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 sm:bottom-6 sm:left-6 sm:translate-x-0"
    >
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="studio-glass flex items-center gap-1 rounded-full px-2 py-1.5"
      >
        {githubUrl && (
          <DockIcon mouseX={mouseX} label="GitHub" href={githubUrl}>
            <GitHubIcon className="h-[17px] w-[17px]" />
          </DockIcon>
        )}
        {linkedinUrl && (
          <DockIcon mouseX={mouseX} label="LinkedIn" href={linkedinUrl}>
            <LinkedInIcon className="h-4 w-4" />
          </DockIcon>
        )}
        <span
          aria-hidden="true"
          className="mx-0.5 h-4 w-px bg-slate-900/10 dark:bg-sky-200/15"
        />
        <DockIcon
          mouseX={mouseX}
          label={copied ? 'Copied!' : 'Copy email'}
          onClick={handleCopyEmail}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.7, filter: 'blur(3px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.7, filter: 'blur(3px)' }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-center"
              >
                <Check className="h-4 w-4 text-emerald-500" />
              </motion.span>
            ) : (
              <motion.span
                key="mail"
                initial={{ opacity: 0, scale: 0.7, filter: 'blur(3px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.7, filter: 'blur(3px)' }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-center"
              >
                <Mail className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </DockIcon>
      </div>
    </motion.aside>
  );
}

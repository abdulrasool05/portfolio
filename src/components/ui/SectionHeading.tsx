'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeUp, VIEWPORT_ONCE } from '@/lib/motion';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  showRule?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  showRule = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn(
        'mb-9',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        className
      )}
    >
      <div
        className={cn(
          'mb-3 flex items-center gap-2',
          align === 'center' && 'justify-center'
        )}
      >
        <span
          aria-hidden="true"
          className="h-1 w-7 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.4)]"
        />
      </div>
      <div
        className={cn(
          'flex items-center gap-6',
          align === 'center' && 'justify-center'
        )}
      >
        <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#071224] sm:text-4xl dark:text-[#F8FAFC]">
          {title}
        </h2>
        {showRule && align === 'left' && (
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-gradient-to-r from-slate-900/12 via-slate-900/5 to-transparent sm:block dark:from-sky-200/16 dark:via-sky-200/6 dark:to-transparent"
          />
        )}
      </div>
      {description && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}

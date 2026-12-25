'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SPRING_SNAPPY } from '@/lib/motion';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'border border-transparent bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-blue-600/25 hover:from-blue-500 hover:to-sky-400 hover:shadow-lg hover:shadow-sky-500/30',
  secondary:
    'border border-slate-900/12 bg-white/80 text-[#071224] backdrop-blur-md hover:border-blue-500/40 hover:bg-white dark:border-sky-200/15 dark:bg-[#0B172C]/75 dark:text-white dark:hover:border-sky-400/40 dark:hover:bg-[#102242]',
  ghost:
    'border border-transparent bg-transparent text-slate-600 hover:bg-blue-500/10 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-sky-400/10 dark:hover:text-white',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-sm gap-2.5',
};

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  onClick,
  className,
  ariaLabel,
  type = 'button',
  strength = 0.16,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawX.set((event.clientX - centerX) * strength);
    rawY.set((event.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = cn(
    'inline-flex cursor-pointer select-none items-center justify-center rounded-full font-medium tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8FD] dark:focus-visible:ring-offset-[#050B16]',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex"
    >
      {href ? (
        <motion.a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_SNAPPY}
          className={sharedClasses}
        >
          {children}
        </motion.a>
      ) : (
        <motion.button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_SNAPPY}
          className={sharedClasses}
        >
          {children}
        </motion.button>
      )}
    </motion.div>
  );
}

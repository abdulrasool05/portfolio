'use client';

import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  maxTilt?: number;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(56, 189, 248, 0.13)',
  tilt = false,
  maxTilt = 4.5,
  onClick,
  role,
  tabIndex,
  ariaLabel,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 280, damping: 30, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 280, damping: 30, mass: 0.4 });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 260, damping: 28, mass: 0.5 });
  const smoothNormY = useSpring(normY, { stiffness: 260, damping: 28, mass: 0.5 });
  const hoverScale = useSpring(hovered && !prefersReducedMotion ? 1.008 : 1, {
    stiffness: 260,
    damping: 26,
    mass: 0.5,
  });

  const rotateX = useTransform(smoothNormY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothNormX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothNormX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(smoothNormY, [-0.5, 0.5], [15, 85]);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${springX}px ${springY}px, ${spotlightColor}, transparent 52%)`;
  const glareBg = useMotionTemplate`radial-gradient(240px circle at ${glareX}% ${glareY}%, rgba(186, 230, 253, 0.14), transparent 62%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);
    if (!prefersReducedMotion) {
      normX.set(localX / rect.width - 0.5);
      normY.set(localY / rect.height - 0.5);
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick();
    }
  };

  if (tilt) {
    return (
      <div
        ref={cardRef}
        role={role}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cn(
          'group relative h-full w-full [perspective:1200px]',
          onClick &&
            'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70'
        )}
      >
        <motion.div
          style={{
            rotateX: prefersReducedMotion ? 0 : rotateX,
            rotateY: prefersReducedMotion ? 0 : rotateY,
            scale: prefersReducedMotion ? 1 : hoverScale,
            transformStyle: 'preserve-3d',
          }}
          className={cn(
            'relative h-full w-full rounded-[22px]',
            hovered && !prefersReducedMotion && 'will-change-transform'
          )}
        >
          <div
            aria-hidden="true"
            style={{ position: 'absolute' }}
            className="studio-glass pointer-events-none inset-0 overflow-hidden rounded-[22px] transition-shadow duration-300 group-hover:shadow-[0_22px_50px_-14px_rgba(15,35,75,0.16)] dark:group-hover:shadow-[0_28px_60px_-14px_rgba(2,6,18,0.9)]"
          >
            <motion.div
              style={{ background: spotlightBg }}
              className={cn(
                'pointer-events-none absolute -inset-px rounded-[22px] transition-opacity duration-300',
                hovered ? 'opacity-100' : 'opacity-0'
              )}
            />
            <motion.div
              style={{ background: glareBg }}
              className={cn(
                'pointer-events-none absolute inset-0 rounded-[22px] mix-blend-soft-light transition-opacity duration-300 dark:mix-blend-screen',
                hovered ? 'opacity-100' : 'opacity-0'
              )}
            />
          </div>

          <div
            style={{ transformStyle: 'preserve-3d' }}
            className={cn('relative z-10 h-full', className)}
          >
            {children}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'studio-glass group relative overflow-hidden rounded-[22px] transition-all duration-300 hover:-translate-y-0.5',
        onClick &&
          'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70',
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className={cn(
          'pointer-events-none absolute -inset-px rounded-[22px] transition-opacity duration-300',
          hovered ? 'opacity-100' : 'opacity-0'
        )}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

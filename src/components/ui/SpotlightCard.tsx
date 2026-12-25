'use client';

import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(56, 189, 248, 0.13)',
  onClick,
  role,
  tabIndex,
  ariaLabel,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 280, damping: 30, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 280, damping: 30, mass: 0.4 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${springX}px ${springY}px, ${spotlightColor}, transparent 52%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick();
    }
  };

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
      {/* Zero-rerender spring-damped specular sheen */}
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

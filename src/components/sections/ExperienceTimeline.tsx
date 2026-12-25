'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { experiences } from '@/data/experience';
import type { ExperienceItem } from '@/types/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionWave } from '@/components/ui/SectionWave';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { cn } from '@/lib/utils';
import { fadeUp, SPRING_SNAPPY, VIEWPORT_ONCE } from '@/lib/motion';

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 82%', 'end 68%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const railHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden bg-[#E8F1FC] dark:bg-[#081224]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-32 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-blue-400/12 blur-[130px] dark:bg-sky-500/12"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 columns: Sticky editorial section anchor */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading title="Experience" showRule={false} className="mb-0" />
            </div>
          </div>

          {/* Right 8 columns: Scroll-illuminated spine + sibling-dimming ledger cards */}
          <div
            ref={containerRef}
            onMouseLeave={() => setHoveredId(null)}
            className="relative pl-8 sm:pl-11 lg:col-span-8"
          >
            {/* Precision vertical hairline spine */}
            <div
              aria-hidden="true"
              className="absolute top-4 bottom-4 left-[11px] w-[2px] rounded-full bg-slate-900/10 sm:left-[15px] dark:bg-sky-200/10"
            />
            {/* Scroll-linked glowing cobalt-to-ice-blue progress spine */}
            <motion.div
              aria-hidden="true"
              style={{ height: railHeight }}
              className="absolute top-4 left-[11px] w-[2px] rounded-full bg-gradient-to-b from-sky-300 via-blue-500 to-blue-700 shadow-[0_0_12px_rgba(56,189,248,0.5)] sm:left-[15px]"
            />

            <div className="space-y-4">
              {experiences.map((item) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  isDimmed={hoveredId !== null && hoveredId !== item.id}
                  isFocused={hoveredId === item.id}
                  onHover={() => setHoveredId(item.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wave transition into Projects */}
      <SectionWave
        variant="soft"
        fillClassName="fill-[#F5F8FC] dark:fill-[#050A14]"
      />
    </section>
  );
}

interface TimelineItemProps {
  item: ExperienceItem;
  isDimmed: boolean;
  isFocused: boolean;
  onHover: () => void;
}

function TimelineItem({ item, isDimmed, isFocused, onHover }: TimelineItemProps) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(item.highlights && item.highlights.length > 0);
  const isWordmark = item.logoFit === 'wordmark';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      onMouseEnter={onHover}
      className={cn(
        'relative transition-opacity duration-200 ease-out',
        isDimmed ? 'opacity-55' : 'opacity-100'
      )}
    >
      {/* Luminous ice-blue timeline node */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border bg-[#E8F1FC] transition-all duration-200 sm:-left-11 sm:h-8 sm:w-8 dark:bg-[#081224]',
          isFocused
            ? 'scale-110 border-blue-500/40 shadow-[0_0_16px_rgba(56,189,248,0.45)] dark:border-sky-300/50'
            : 'border-slate-900/10 dark:border-sky-200/20'
        )}
      >
        <span
          className={cn(
            'h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-600 to-sky-300 transition-shadow duration-200',
            isFocused
              ? 'shadow-[0_0_14px_rgba(56,189,248,0.9)]'
              : 'shadow-[0_0_10px_rgba(56,189,248,0.5)]'
          )}
        />
      </span>

      <SpotlightCard className="p-5 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Official logo in specular bezel + company + role */}
          <div className="flex items-center gap-4">
            {isWordmark ? (
              <div className="flex h-12 w-28 shrink-0 items-center justify-center rounded-xl border border-slate-900/8 bg-white px-2.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(15,23,42,0.06)] sm:h-13 sm:w-32 dark:border-white/15">
                <Image
                  src={item.logoPath}
                  alt={`${item.company} logo`}
                  width={134}
                  height={34}
                  className="h-auto w-full object-contain"
                />
              </div>
            ) : (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-900/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_8px_rgba(15,23,42,0.08)] sm:h-13 sm:w-13 dark:border-white/15">
                <Image
                  src={item.logoPath}
                  alt={`${item.company} logo`}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-semibold tracking-tight text-[#071224] sm:text-lg dark:text-white">
                  {item.company}
                </h3>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${item.company} website`}
                    className="group/ext inline-flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-blue-600 dark:hover:bg-sky-400/15 dark:hover:text-sky-300"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
                  </a>
                )}
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {item.role}
              </p>
              <div className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <MapPin className="h-3 w-3" />
                <span>{item.location}</span>
              </div>
            </div>
          </div>

          {/* Subtle optical leader line on desktop */}
          <span
            aria-hidden="true"
            className="mx-3 hidden h-px flex-1 bg-gradient-to-r from-transparent via-slate-900/10 to-transparent md:block dark:via-sky-200/12"
          />

          {/* Specular tabular-nums date pill (+ future expandable toggle) */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/[0.08] px-3.5 py-1.5 font-mono text-xs font-medium tabular-nums text-blue-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-sky-400/22 dark:bg-sky-400/[0.11] dark:text-sky-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
              <Calendar className="h-3.5 w-3.5" />
              {item.period}
            </span>

            {hasDetails && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-label={expanded ? 'Hide details' : 'Show details'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white text-slate-600 transition-colors hover:bg-blue-500/10 dark:border-sky-200/15 dark:bg-[#0F203D] dark:text-slate-300"
              >
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    expanded && 'rotate-180'
                  )}
                />
              </button>
            )}
          </div>
        </div>

        {/* Future-ready expandable details (hidden until `highlights` is populated) */}
        <AnimatePresence initial={false}>
          {hasDetails && expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={SPRING_SNAPPY}
              className="overflow-hidden"
            >
              <div className="mt-5 border-t border-slate-900/8 pt-4 dark:border-sky-200/10">
                <ul className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.highlights?.map((point, index) => (
                    <li key={index} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {item.techStack && item.techStack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-900/10 bg-[#E2EEFC] px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-sky-200/12 dark:bg-[#0F203D] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </motion.div>
  );
}

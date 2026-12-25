'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillCategories } from '@/data/skills';
import type { SkillCategory } from '@/types/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { cn } from '@/lib/utils';
import { SPRING_SNAPPY } from '@/lib/motion';

type SkillFilter = 'all' | SkillCategory['id'];

const TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...skillCategories.map((cat) => ({ id: cat.id, label: cat.label })),
];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<SkillFilter>('all');

  const visibleGroups =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden bg-[#E8F1FC] px-6 py-20 sm:py-24 dark:bg-[#081224]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[24rem] w-[42rem] rounded-full bg-blue-400/10 blur-[130px] dark:bg-sky-500/10"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading title="Skills" showRule={false} className="mb-0" />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="studio-glass inline-flex flex-wrap items-center gap-1 self-start rounded-full p-1"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-[#071224] dark:text-slate-300 dark:hover:text-white'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_10px_rgba(37,99,235,0.3)]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={cn(activeTab !== 'all' && 'md:col-span-3')}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="mb-4 border-b border-slate-900/8 pb-3 dark:border-sky-200/10">
                    <h3 className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-300">
                      {group.label}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                        className="cursor-default rounded-xl border border-slate-900/10 bg-white/85 px-3 py-1.5 text-sm font-medium text-[#071224] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors hover:border-blue-500/40 hover:bg-blue-500/8 dark:border-sky-200/12 dark:bg-[#060E1D]/80 dark:text-slate-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-sky-400/40 dark:hover:bg-sky-400/12"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

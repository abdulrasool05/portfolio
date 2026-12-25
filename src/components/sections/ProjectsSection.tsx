'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { OceanContours } from '@/components/ui/OceanContours';
import { SectionWave } from '@/components/ui/SectionWave';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '@/lib/motion';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden"
    >
      {/* Subtle studio ocean ambient lighting behind projects */}
      <OceanContours variant="subtle" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading title="Projects" />

        {/* Concentric Bezel 2-column Studio Card Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              className="flex"
            >
              <SpotlightCard className="flex h-full w-full flex-col">
                {/* Concentric recessed visual stage (R_outer=22px, p=10px -> R_inner=12px) */}
                <div className="p-2.5 pb-0">
                  <div className="relative overflow-hidden rounded-[13px] shadow-inner ring-1 ring-slate-900/10 ring-inset dark:ring-white/12">
                    <ProjectVisual
                      type={project.visualType}
                      className="border-b-0 transition-transform duration-500 ease-out group-hover:scale-[1.018]"
                    />
                    {/* Subtle optical top glass lip inside visual stage */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-[#071224] dark:text-white">
                      {project.title}
                    </h3>
                    <span className="mt-0.5 shrink-0 rounded-full border border-slate-900/10 bg-[#E2EEFC]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-sky-200/15 dark:bg-[#0F203D] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-[1.68] text-slate-600 dark:text-slate-300/85">
                    {project.summary}
                  </p>

                  {/* Tactile specular keycap tech pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-900/8 bg-slate-900/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-sky-200/12 dark:bg-white/[0.035] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Tactile repository action pills */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-900/8 pt-4 dark:border-sky-200/10">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#071224] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-700 dark:border-sky-200/15 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-sky-400/40 dark:hover:bg-sky-400/15 dark:hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>

                    {project.secondaryRepoUrl && (
                      <a
                        href={project.secondaryRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#071224] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-700 dark:border-sky-200/15 dark:bg-white/[0.04] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-sky-400/40 dark:hover:bg-sky-400/15 dark:hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{project.secondaryRepoLabel ?? 'Backend Repo'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Bottom sculpted arch wave into Skills */}
      <SectionWave
        variant="arch"
        fillClassName="fill-[#E8F1FC] dark:fill-[#081224]"
      />
    </section>
  );
}

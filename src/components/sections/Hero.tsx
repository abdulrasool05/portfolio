'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { OceanContours } from '@/components/ui/OceanContours';
import { SectionWave } from '@/components/ui/SectionWave';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { EASE_OUT_EXPO, staggerContainer } from '@/lib/motion';

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE_OUT_EXPO },
  },
};

const wordReveal = {
  hidden: { opacity: 0, y: 10, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.48, ease: EASE_OUT_EXPO },
  },
};

export function Hero() {
  const { scrollY } = useScroll();
  const portraitParallaxY = useTransform(scrollY, [0, 650], [0, -24]);

  const nameWords = profile.name.split(' ');

  return (
    <section
      id="about"
      className="relative flex min-h-[93svh] flex-col justify-between overflow-hidden pt-24"
    >
      {/* Physical studio ocean lighting (zero wireframe lines, zero purple) */}
      <OceanContours variant="hero" />

      {/* Combined Hero + About spread */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-10 sm:py-14 lg:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left 7 columns: Eyebrow, optical word-reveal name, bio, CTAs, machined Education card */}
          <div className="lg:col-span-7">
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-3.5 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-sky-300/20 dark:bg-sky-400/[0.08] dark:shadow-[inset_0_1px_0_rgba(186,230,253,0.16)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
              />
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-blue-700 uppercase sm:text-xs dark:text-sky-300">
                Software Engineering · {profile.education.school}
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.055, delayChildren: 0.06 },
                },
              }}
              className="mt-4 flex flex-wrap gap-x-[0.26em] text-4xl font-bold tracking-[-0.03em] text-[#071224] sm:text-5xl lg:text-[4rem] lg:leading-[1.04] dark:text-[#F8FAFC]"
            >
              {nameWords.map((word) => (
                <motion.span key={word} variants={wordReveal} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-5 max-w-[58ch] text-base leading-[1.7] text-slate-600 sm:text-[17px] dark:text-slate-300/90"
            >
              {profile.about[0]}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#projects" variant="primary" size="lg">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#experience" variant="secondary" size="lg">
                <span>Experience</span>
              </MagneticButton>
            </motion.div>

            {/* Machined Studio-Glass uOttawa Education Ledger Card */}
            <motion.div variants={heroItem} className="mt-8 max-w-xl">
              <SpotlightCard className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center">
                      <Image
                        src={profile.education.logoLightPath}
                        alt={profile.education.school}
                        width={126}
                        height={30}
                        className="h-6 w-auto object-contain sm:h-7 dark:hidden"
                      />
                      <Image
                        src={profile.education.logoDarkPath}
                        alt={profile.education.school}
                        width={126}
                        height={30}
                        className="hidden h-6 w-auto object-contain sm:h-7 dark:block"
                      />
                    </div>
                    <p className="text-sm font-semibold tracking-tight text-[#071224] dark:text-white">
                      {profile.education.degree}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {profile.education.period} · {profile.education.location}
                    </p>
                    <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-sky-300">
                      {profile.education.expectedGraduation}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-blue-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                      {profile.education.cgpa}
                    </span>
                    <span className="inline-flex rounded-full border border-slate-900/10 bg-slate-900/[0.03] px-3 py-1 text-xs font-medium text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-sky-200/15 dark:bg-[#0F203D]/80 dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      {profile.education.honors}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Right 5 columns: Concentric Double-Bezel Portrait Chassis (R_outer=28px, p=10px -> R_inner=18px) */}
          <motion.div
            variants={heroItem}
            style={{ y: portraitParallaxY }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-sm lg:max-w-[395px]">
              {/* Soft off-surface ice-blue ambient rim backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-blue-600/28 via-sky-400/20 to-cyan-300/12 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              {/* Outer machined bezel */}
              <div className="studio-glass relative rounded-[28px] p-2.5">
                {/* Inner concentric portrait frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#0B172C] ring-1 ring-slate-900/10 ring-inset dark:ring-white/15">
                  <Image
                    src={profile.portraitPath}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 1024px) 88vw, 395px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    priority
                  />
                  {/* Subtle optical inner glass lip + bottom vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[18px] bg-gradient-to-t from-[#050A14]/35 via-transparent to-white/[0.04] ring-1 ring-white/20 ring-inset"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Layered sculpted wave flowing straight into Experience */}
      <SectionWave
        variant="layered"
        fillClassName="fill-[#E8F1FC] dark:fill-[#081224]"
        secondaryFillClassName="fill-blue-500/12 dark:fill-sky-400/12"
      />
    </section>
  );
}

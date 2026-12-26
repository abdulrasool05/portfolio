'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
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
      <OceanContours variant="hero" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-10 sm:py-14 lg:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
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

          <motion.div
            variants={heroItem}
            style={{ y: portraitParallaxY }}
            className="lg:col-span-5"
          >
            <PortraitFrame src={profile.portraitPath} alt={profile.name} />
          </motion.div>
        </motion.div>
      </div>

      <SectionWave
        variant="layered"
        fillClassName="fill-[#E8F1FC] dark:fill-[#081224]"
        secondaryFillClassName="fill-blue-500/12 dark:fill-sky-400/12"
      />
    </section>
  );
}

function PortraitFrame({ src, alt }: { src: string; alt: string }) {
  const [isFlat, setIsFlat] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const shouldSlant = !isFlat && !prefersReducedMotion;

  return (
    <div
      onMouseEnter={() => setIsFlat(true)}
      onMouseLeave={() => setIsFlat(false)}
      className="group relative mx-auto max-w-sm [perspective:950px] lg:max-w-[395px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-blue-600/28 via-sky-400/20 to-cyan-300/12 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <motion.div
        initial={false}
        animate={
          shouldSlant
            ? { rotateY: -16, rotateX: 2, rotateZ: 2.5, scale: 1 }
            : { rotateY: 0, rotateX: 0, rotateZ: 0, scale: isFlat && !prefersReducedMotion ? 1.015 : 1 }
        }
        transition={{ type: 'spring', stiffness: 170, damping: 22, mass: 0.8 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative rounded-[28px] p-2.5"
      >
        {[7, 6, 5, 4, 3, 2, 1].map((i) => {
          const isBackEdge = i === 7;
          return (
            <motion.div
              key={i}
              aria-hidden="true"
              initial={false}
              animate={
                shouldSlant
                  ? { x: i * 0.85, y: i * 0.1, z: -i * 1.5 }
                  : { x: 0, y: 0, z: 0 }
              }
              transition={{ type: 'spring', stiffness: 170, damping: 22, mass: 0.8 }}
              className={
                isBackEdge
                  ? 'pointer-events-none absolute inset-0 rounded-[28px] border border-slate-400/40 bg-white/35 shadow-[0_28px_60px_-14px_rgba(15,35,75,0.3)] dark:border-white/25 dark:bg-white/[0.04] dark:shadow-[0_36px_74px_-14px_rgba(2,6,18,0.95)]'
                  : 'pointer-events-none absolute inset-0 rounded-[28px] border border-slate-400/20 border-r-slate-500/30 bg-white/30 dark:border-white/[0.07] dark:border-r-white/[0.18] dark:bg-white/[0.025]'
              }
            />
          );
        })}

        <div
          aria-hidden="true"
          style={{ position: 'absolute', transform: 'translateZ(0px)' }}
          className="studio-glass pointer-events-none inset-0 rounded-[28px] transition-shadow duration-500 group-hover:shadow-[0_26px_58px_-14px_rgba(15,35,75,0.2)] dark:group-hover:shadow-[0_32px_68px_-14px_rgba(2,6,18,0.92)]"
        />

        <div
          style={{ transform: 'translateZ(1px)' }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#0B172C] shadow-[inset_0_2px_10px_rgba(0,0,0,0.35)] ring-1 ring-slate-900/10 ring-inset dark:ring-white/15"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 88vw, 395px"
            className="object-cover object-top"
            priority
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[18px] bg-gradient-to-br from-white/18 via-sky-200/[0.06] to-transparent mix-blend-soft-light transition-opacity duration-500 dark:from-sky-100/16 dark:via-sky-300/[0.04] dark:mix-blend-screen ${
              shouldSlant ? 'opacity-100' : 'opacity-25'
            }`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[18px] bg-gradient-to-t from-[#050A14]/35 via-transparent to-white/[0.04] ring-1 ring-white/20 ring-inset"
          />
        </div>
      </motion.div>
    </div>
  );
}

import { Hero } from '@/components/sections/Hero';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceTimeline />
      <ProjectsSection />
      <SkillsSection />
    </>
  );
}

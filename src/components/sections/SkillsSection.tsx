"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import SkillBadge from '@/components/shared/SkillBadge';
import { skillsData } from '@/data/portfolio';

const SkillCategory = ({ title, skills }: { title: string, skills: typeof skillsData.frontend }) => (
  <div className="mb-10">
    <h3 className="text-2xl font-semibold text-center mb-6 font-headline text-primary/80">{title}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {skills.map((skill, index) => (
        <div key={skill.name} className="animate-fade-in" style={{ animationDelay: `${index * 0.05 + 0.1}s` }}>
          <SkillBadge {...skill} />
        </div>
      ))}
    </div>
  </div>
);

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-background" aria-label="Technology stack">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="The technologies and tools I use to build production-ready software.">
          Technology Stack
        </SectionTitle>
        <div className="max-w-5xl mx-auto">
          <SkillCategory title="Frontend" skills={skillsData.frontend} />
          <SkillCategory title="Backend" skills={skillsData.backend} />
          <SkillCategory title="Databases & Cloud" skills={skillsData.databases} />
          <SkillCategory title="Tools & Platforms" skills={skillsData.tools} />
        </div>
      </div>
    </section>
  );
}

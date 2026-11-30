import SectionTitle from '@/components/shared/SectionTitle';
import SkillBadge from '@/components/shared/SkillBadge';
import { skillsData } from '@/data/portfolio';

const SkillCategory = ({
  title,
  skills,
}: {
  title: string;
  skills: typeof skillsData.frontend;
}) => (
  <div className="space-y-4">
    <h3 className="text-sm font-medium text-[#a3a9b8] font-headline">{title}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {skills.map((skill) => (
        <SkillBadge key={skill.name} {...skill} />
      ))}
    </div>
  </div>
);

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-[#0e1119] border-y border-white/[0.06]"
      aria-label="Technology stack"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="The technologies and frameworks I use in production.">
          Technology Stack
        </SectionTitle>
        <div className="space-y-8">
          <SkillCategory title="Frontend" skills={skillsData.frontend} />
          <SkillCategory title="Backend" skills={skillsData.backend} />
          <SkillCategory title="Databases & Cloud" skills={skillsData.databases} />
          <SkillCategory title="Tools & Mobile" skills={skillsData.tools} />
        </div>
      </div>
    </section>
  );
}

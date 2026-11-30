"use client";
import { useState } from 'react';
import SectionTitle from '@/components/shared/SectionTitle';
import ProjectCard from '@/components/shared/ProjectCard';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { projects, WHATSAPP_MESSAGES } from '@/data/portfolio';

const categories = ['All', 'Web', 'Web App', 'SaaS', 'Mobile'];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-20 md:py-24 bg-[#0e1119] border-y border-white/[0.06]"
      aria-label="Projects"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionTitle
            subtitle="Production websites, SaaS tools, and mobile apps shipped for real users."
            className="mb-0"
          >
            Selected Projects
          </SectionTitle>

          {/* Clean segmented filter tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#11141c] border border-white/[0.08] self-start md:self-auto"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-[#1a1e28] text-[#eef0f5] border border-white/[0.1]'
                      : 'text-[#7a8296] hover:text-[#eef0f5] border border-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <div className="mt-12">
          <WhatsAppCTA
            text="Have a Similar Project?"
            message={WHATSAPP_MESSAGES.general}
            variant="outline"
            size="md"
            id="projects-whatsapp-cta"
          />
        </div>
      </div>
    </section>
  );
}

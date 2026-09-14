"use client";
import { useState } from 'react';
import SectionTitle from '@/components/shared/SectionTitle';
import ProjectCard from '@/components/shared/ProjectCard';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { projects, WHATSAPP_MESSAGES } from '@/data/portfolio';

const categories = ['All', 'Web', 'Web App', 'SaaS', 'Mobile'];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-background" aria-label="Projects">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Real projects built for real businesses and users.">
          Selected Projects
        </SectionTitle>

        <div className="flex justify-center mb-10 flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${activeCategory === category
                ? 'bg-primary text-primary-foreground shadow-md transform scale-105'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project, index) => (
            <div key={project.title} className="animate-fade-in" style={{ animationDelay: `${index * 0.1 + 0.1}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        {/* CTA after projects */}
        <div className="text-center mt-16">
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

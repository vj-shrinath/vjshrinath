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
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 backdrop-blur-md border ${
                activeCategory === category
                ? 'bg-gradient-to-r from-primary to-accent text-white border-white/20 shadow-[0_0_20px_rgba(var(--primary),0.5)] transform scale-105'
                : 'bg-white/5 text-muted-foreground border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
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

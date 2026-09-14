"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import { motion } from 'framer-motion';
import { developmentProcess } from '@/data/portfolio';

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-indigo-50 dark:bg-indigo-900/10" aria-label="Development process">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="A structured, transparent approach to every project.">
          Development Process
        </SectionTitle>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developmentProcess.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative p-8 rounded-3xl glass-dark border border-white/5 hover:border-primary/20 transition-all duration-500 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/60">Step {step.step}</span>
                    <h3 className="text-lg font-bold font-headline text-white">{step.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>

                <span className="absolute top-4 right-6 text-6xl font-black text-white/[0.03] pointer-events-none group-hover:text-primary/[0.05] transition-colors" aria-hidden="true">
                  {step.step}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import { motion } from 'framer-motion';
import { Zap, Code, Search, Users, Shield, Globe } from 'lucide-react';

const reasons = [
  {
    icon: Code,
    title: 'Business-First Development',
    description: 'Every project starts with understanding your goals. I build for your business objectives, not just to write code.',
  },
  {
    icon: Zap,
    title: 'Fast, Performance-Optimized',
    description: 'Sites built to load fast and score well on Core Web Vitals. Speed matters for user experience and search rankings.',
  },
  {
    icon: Search,
    title: 'SEO Built In From Day One',
    description: 'Technical SEO is part of my development process — semantic HTML, structured data, and search-friendly architecture.',
  },
  {
    icon: Users,
    title: 'Single Point of Contact',
    description: 'Work directly with the developer building your project. No project managers, no handoffs, no miscommunication.',
  },
  {
    icon: Shield,
    title: 'Clean, Maintainable Code',
    description: 'Code that you can understand, extend, and maintain. Built with modern best practices and documented properly.',
  },
  {
    icon: Globe,
    title: 'Available Across India & Internationally',
    description: 'Based in Pune, India. Available for remote collaboration with clients across India and internationally.',
  },
];

export default function WhyMeSection() {
  return (
    <section className="py-24 bg-indigo-50 dark:bg-indigo-900/10" aria-label="Why work with me">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="What you can expect when we work together.">
          Why Work With Me
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="p-8 rounded-3xl glass-dark border border-white/5 hover:border-primary/20 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-5">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold font-headline text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

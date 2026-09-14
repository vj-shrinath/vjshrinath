"use client";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/shared/SectionTitle';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { services, WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden" aria-label="Services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="From custom websites to full-stack web applications and mobile apps — here's how I can help.">
          Services
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <Link
                  href={`/${service.slug}`}
                  className="group block h-full p-1 rounded-3xl bg-gradient-to-tr from-white/5 to-white/10 hover:from-primary/20 hover:to-accent/20 transition-all duration-500"
                >
                  <div className="h-full p-8 rounded-[22px] glass-dark border border-white/5 flex flex-col relative overflow-hidden">
                    <div className="flex items-start gap-5 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold font-headline text-white group-hover:text-primary transition-colors leading-tight">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">
                      {service.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </div>

                    <span className="absolute bottom-[-20%] right-[-5%] text-8xl font-black text-white/[0.02] pointer-events-none group-hover:text-primary/[0.05] transition-colors italic" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA after services */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <WhatsAppCTA
            text="Discuss Your Project"
            message={WHATSAPP_MESSAGES.general}
            variant="outline"
            size="md"
            id="services-whatsapp-cta"
          />
        </motion.div>
      </div>
    </section>
  );
}

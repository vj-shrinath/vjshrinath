import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/shared/SectionTitle';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { services, WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-24 bg-[#0b0d14]" aria-label="Services">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="From custom business websites to full-stack web applications and Flutter mobile apps.">
          Services
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/${service.slug}`}
                className="group flex flex-col justify-between p-6 bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] rounded-xl transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center">
                      <Icon className="h-4 w-4 text-[#a3a9b8] group-hover:text-primary transition-colors" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-mono text-[#7a8296] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold font-headline text-[#eef0f5] group-hover:text-white mb-2 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-[#a3a9b8] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-sm font-medium text-primary">
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="pt-4">
          <WhatsAppCTA
            text="Discuss Your Project"
            message={WHATSAPP_MESSAGES.general}
            variant="outline"
            size="md"
            id="services-whatsapp-cta"
          />
        </div>
      </div>
    </section>
  );
}

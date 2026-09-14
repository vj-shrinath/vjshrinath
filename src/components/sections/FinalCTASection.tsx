"use client";
import { motion } from 'framer-motion';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FinalCTASection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden" aria-label="Start a project">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-black font-headline mb-6 tracking-tight">
            Have a project in mind?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Let&apos;s build it. Reach out on WhatsApp for a quick conversation, or send me your project details through the enquiry form.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppCTA
              text="Start a Project"
              message={WHATSAPP_MESSAGES.general}
              variant="primary"
              size="lg"
              id="final-whatsapp-cta"
            />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-14 px-8 text-lg rounded-full border border-primary/20 text-foreground hover:bg-primary/5 font-medium transition-all hover:scale-105"
            >
              Send Project Enquiry <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

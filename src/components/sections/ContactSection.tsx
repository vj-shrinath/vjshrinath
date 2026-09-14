"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import { Mail } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProjectEnquiryForm from '../shared/ContactForm';
import WhatsAppCTA, { WhatsAppSvg } from '../shared/WhatsAppCTA';
import { CONTACT, WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden" aria-label="Contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle subtitle="Have a project in mind? Let's discuss how I can help.">
          Tell Me About Your Project
        </SectionTitle>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-headline text-white">
                Let&apos;s build something great together.
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Whether you need a custom website, a web application, or a mobile app — 
                reach out and I&apos;ll get back to you within a few hours.
              </p>
            </div>

            <div className="space-y-5">
              {/* WhatsApp — Primary */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                  <WhatsAppSvg className="h-5 w-5 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">WhatsApp (Fastest)</p>
                  <a 
                    href={CONTACT.whatsappUrl(WHATSAPP_MESSAGES.general)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-base text-white hover:text-[#25D366] transition-colors font-medium"
                  >
                    +91 86684 39274
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="text-base text-white hover:text-primary transition-colors font-medium">
                    {CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-2">Based in:</p>
              <p className="text-white font-medium">{CONTACT.location}</p>
              <p className="text-sm text-muted-foreground mt-1">Available for projects across India and internationally.</p>
            </div>
          </motion.div>

          {/* Project Enquiry Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 p-8 md:p-10 rounded-[2.5rem] glass-dark border border-white/5 shadow-2xl"
          >
            <ProjectEnquiryForm />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />
    </section>
  );
}

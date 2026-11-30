import SectionTitle from '@/components/shared/SectionTitle';
import { Mail } from 'lucide-react';
import ProjectEnquiryForm from '../shared/ContactForm';
import { WhatsAppSvg } from '../shared/WhatsAppCTA';
import { CONTACT, WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-[#0b0d14]" aria-label="Contact">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Share your goals, timeline, and scope. I typically reply within a few hours.">
          Tell Me About Your Project
        </SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08] space-y-6">
              <div>
                <h3 className="text-lg font-semibold font-headline text-[#eef0f5] mb-2">
                  Direct Contact
                </h3>
                <p className="text-[#a3a9b8] text-sm leading-relaxed">
                  Reach out directly for websites, custom web apps, SaaS MVPs, or Flutter mobile projects.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                    <WhatsAppSvg className="h-4 w-4 text-[#4cc38a]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#7a8296]">WhatsApp</p>
                    <a
                      href={CONTACT.whatsappUrl(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#eef0f5] hover:text-primary transition-colors tabular-nums"
                    >
                      +91 86684 39274
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#7a8296]">Email</p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-sm font-medium text-[#eef0f5] hover:text-primary transition-colors break-all"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-1">
                <p className="text-xs text-[#7a8296]">Location</p>
                <p className="text-sm font-medium text-[#eef0f5]">{CONTACT.location}</p>
                <p className="text-xs text-[#a3a9b8]">
                  Available across Maharashtra, India, and remote worldwide.
                </p>
              </div>
            </div>
          </div>

          {/* Project Enquiry Form */}
          <div className="lg:col-span-3 p-6 md:p-8 rounded-2xl bg-[#11141c] border border-white/[0.08]">
            <ProjectEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}

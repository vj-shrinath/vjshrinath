import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function FinalCTASection() {
  return (
    <section
      className="py-20 md:py-24 bg-[#0e1119] border-y border-white/[0.06]"
      aria-label="Start a project"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-12 rounded-2xl bg-[#11141c] border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-semibold font-headline tracking-[-0.02em] text-[#eef0f5] mb-3">
              Have a project in mind?
            </h2>
            <p className="text-base md:text-lg text-[#a3a9b8] leading-relaxed">
              Message me on WhatsApp for a direct conversation, or send your project brief through the form below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <WhatsAppCTA
              text="Start a Project"
              message={WHATSAPP_MESSAGES.general}
              variant="primary"
              size="lg"
              id="final-whatsapp-cta"
            />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-medium rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Send Enquiry</span>
              <ArrowRight className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

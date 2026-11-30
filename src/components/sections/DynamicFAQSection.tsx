"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { FAQItem } from '@/data/portfolio';

interface DynamicFAQSectionProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function DynamicFAQSection({
  faqs,
  title = 'Frequently Asked Questions',
  subtitle = 'Common questions about starting a project.',
}: DynamicFAQSectionProps) {
  if (!faqs.length) return null;

  return (
    <section className="py-20 bg-[#0e1119] border-y border-white/[0.06]" aria-label={title}>
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={subtitle}>{title}</SectionTitle>
        <Accordion type="single" collapsible className="max-w-4xl space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`faq-item-${index}`}
              className="border border-white/[0.08] rounded-xl px-5 bg-[#11141c] data-[state=open]:border-white/[0.16] transition-colors"
            >
              <AccordionTrigger className="text-left font-medium text-base text-[#eef0f5] hover:no-underline hover:text-white transition-colors py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#a3a9b8] text-sm md:text-base leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
}

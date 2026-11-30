"use client";
import SectionTitle from '@/components/shared/SectionTitle';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { homepageFaqs } from '@/data/portfolio';

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 md:py-24 bg-[#0e1119] border-y border-white/[0.06]"
      aria-label="Frequently asked questions"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Common questions about scope, timeline, technology, and working together.">
          Frequently Asked Questions
        </SectionTitle>
        <Accordion type="single" collapsible className="max-w-4xl space-y-3">
          {homepageFaqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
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

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: homepageFaqs.map((faq) => ({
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

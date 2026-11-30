import SectionTitle from '@/components/shared/SectionTitle';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { certifications } from '@/data/portfolio';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-20 md:py-24 bg-[#0e1119] border-y border-white/[0.06]"
      aria-label="Certifications"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Verified certifications and formal training.">
          Certifications
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08] flex flex-col justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                  <BadgeCheck className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-base font-semibold font-headline text-[#eef0f5] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[#7a8296] flex flex-wrap items-center gap-x-2">
                    <span className="text-[#a3a9b8]">{cert.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-xs tabular-nums">{cert.date}</span>
                  </p>
                </div>
              </div>

              {cert.url !== '#' && (
                <div className="pt-4 border-t border-white/[0.06] flex justify-end">
                  <Link
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-[#eef0f5] transition-colors"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

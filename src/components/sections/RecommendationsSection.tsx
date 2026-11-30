import SectionTitle from '@/components/shared/SectionTitle';
import { ExternalLink, User } from 'lucide-react';
import Link from 'next/link';
import { recommendations } from '@/data/portfolio';

export default function RecommendationsSection() {
  return (
    <section id="recommendations" className="py-20 md:py-24 bg-[#0b0d14]" aria-label="Recommendations">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Feedback from leadership I have worked with.">
          Recommendations
        </SectionTitle>

        <div className="max-w-4xl space-y-6">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="p-6 md:p-8 rounded-xl bg-[#11141c] border border-white/[0.08]"
            >
              <blockquote className="text-base md:text-lg text-[#eef0f5] font-sans leading-relaxed mb-6">
                &ldquo;{rec.text}&rdquo;
              </blockquote>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg bg-[#1a1e28] border border-white/[0.08] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <User className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <cite className="text-sm font-semibold text-[#eef0f5] font-headline not-italic block">
                      {rec.author}
                    </cite>
                    <p className="text-xs text-[#7a8296]">
                      {rec.title} · {rec.company}
                    </p>
                  </div>
                </div>

                {rec.url && (
                  <Link
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.08] text-xs font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-colors whitespace-nowrap self-start sm:self-auto"
                  >
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>View letter</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

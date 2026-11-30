import Link from 'next/link';
import { Globe, MapPin, ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/shared/SectionTitle';
import { citySeoPages, globalSeoPages } from '@/data/seo-pages';

export default function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      className="py-20 md:py-24 bg-[#0b0d14]"
      aria-label="Service areas across Maharashtra, India, and globally"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Direct collaboration across Maharashtra cities, pan-India startups, and international remote teams.">
          Service Areas &amp; Specialized Solutions
        </SectionTitle>

        {/* Pan-India & Global Solution Pages */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-sm font-medium text-[#a3a9b8] mb-5">
            <Globe className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>Pan-India &amp; Global Remote Solutions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {globalSeoPages.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="p-5 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors duration-150 group flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#7a8296] mb-2">{item.badge}</p>
                  <h3 className="text-base font-semibold font-headline text-[#eef0f5] group-hover:text-white mb-2">
                    {item.shortTitle}
                  </h3>
                  <p className="text-sm text-[#a3a9b8] line-clamp-3 leading-relaxed">
                    {item.metaDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary mt-4">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.75} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Maharashtra Local Hubs */}
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#a3a9b8] mb-5">
            <MapPin className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>Maharashtra City Coverage</span>
          </div>
          <div className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08]">
            <p className="text-[#a3a9b8] text-sm md:text-base mb-6 max-w-3xl leading-relaxed">
              Based in Pune, I build fast, search-optimized websites, B2B catalogs, QR menu platforms, and Flutter apps for businesses across Maharashtra:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {citySeoPages.map((cityPage) => (
                <Link
                  key={cityPage.slug}
                  href={`/${cityPage.slug}`}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#1a1e28] border border-white/[0.06] hover:border-white/[0.16] text-sm font-medium text-[#eef0f5] hover:text-white transition-colors duration-150"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#7a8296] shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{cityPage.city}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

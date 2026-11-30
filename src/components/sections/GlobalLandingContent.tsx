import Link from 'next/link';
import { Globe, CheckCircle, ArrowRight, Clock, Briefcase } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectCard from '@/components/shared/ProjectCard';
import DynamicFAQSection from '@/components/sections/DynamicFAQSection';
import { CONTACT, projects, services } from '@/data/portfolio';
import { type GlobalSeoPage, globalSeoPages, citySeoPages } from '@/data/seo-pages';

interface GlobalLandingContentProps {
  page: GlobalSeoPage;
}

export default function GlobalLandingContent({ page }: GlobalLandingContentProps) {
  const matchedProjects = projects.filter((p) => page.relatedProjectTitles.includes(p.title));
  const otherGlobalPages = globalSeoPages.filter((g) => g.slug !== page.slug);

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0d14]">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="pb-16 pt-6 border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Global & India Solutions', href: '/#service-areas' },
                { label: page.shortTitle },
              ]}
            />

            <div className="max-w-3xl">
              <p className="text-xs font-mono text-[#7a8296] flex items-center gap-2 mb-4">
                <Globe className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                <span>{page.badge}</span>
              </p>

              <h1 className="text-4xl md:text-5xl font-semibold font-headline mb-5 tracking-[-0.02em] text-[#eef0f5] leading-[1.1]">
                {page.h1}
              </h1>

              <p className="text-lg text-[#a3a9b8] leading-relaxed mb-8">
                {page.heroSubtext}
              </p>

              {/* Target Regions + Timezone Overlap (Unboxed metadata) */}
              <div className="p-5 rounded-xl bg-[#11141c] border border-white/[0.08] mb-8 space-y-3">
                <p className="text-xs font-mono text-[#7a8296] flex flex-wrap items-center gap-x-2 gap-y-1">
                  {page.targetRegions.map((region, idx) => (
                    <span key={region} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span className="text-[#eef0f5]">{region}</span>
                    </span>
                  ))}
                </p>
                <p className="text-sm text-[#a3a9b8] flex items-start gap-2 leading-relaxed">
                  <Clock className="h-4 w-4 text-[#7a8296] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <span>{page.timezoneInfo}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <WhatsAppCTA
                  text={page.ctaText}
                  message={page.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${page.slug}-hero-whatsapp`}
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors whitespace-nowrap"
                >
                  <span>Send Project Brief</span>
                  <ArrowRight className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Who Is This For */}
        <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-6">
              Who This Is Built For
            </h2>
            <ul className="max-w-4xl space-y-3">
              {page.whoIsItFor.map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <CheckCircle className="h-4 w-4 text-primary mt-1 shrink-0" strokeWidth={1.75} />
                  <span className="text-[#eef0f5] text-sm md:text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Engagement Models */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
              Engagement Models
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {page.engagementModels.map((model, i) => (
                <div key={i} className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center mb-4">
                    <Briefcase className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-semibold text-base font-headline text-[#eef0f5] mb-2">{model.title}</h3>
                  <p className="text-sm text-[#a3a9b8] leading-relaxed">{model.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
              What You Get
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <CheckCircle className="h-4 w-4 text-primary mt-1 shrink-0" strokeWidth={1.75} />
                  <span className="text-sm md:text-base text-[#eef0f5]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Relevant Projects */}
        {matchedProjects.length > 0 && (
          <section className="py-16 bg-[#0b0d14]">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
                Selected Production Work
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchedProjects.map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <DynamicFAQSection
          faqs={page.faqs}
          title="Frequently Asked Questions"
          subtitle="Remote collaboration, billing, timelines, and source-code ownership."
        />

        {/* Other Global + Maharashtra Hubs */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div>
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">
                More Global &amp; India Solutions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherGlobalPages.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}`}
                    className="p-5 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors group"
                  >
                    <p className="text-xs font-mono text-[#7a8296] mb-1">{g.badge}</p>
                    <h3 className="font-semibold text-base text-[#eef0f5] group-hover:text-white">
                      {g.shortTitle}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">
                Core Technical Services
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="p-3 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] text-center text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">
                Maharashtra Local Hubs
              </h2>
              <div className="flex flex-wrap gap-2">
                {citySeoPages.slice(0, 8).map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}`}
                    className="px-3.5 py-1.5 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] text-xs text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                  >
                    {c.city}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-[#0b0d14]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="p-8 md:p-10 rounded-2xl bg-[#11141c] border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-2">
                  Ready to build with a dedicated engineer?
                </h2>
                <p className="text-base text-[#a3a9b8]">
                  Share your requirements, timeline, and target market — whether in India, the US, UK, UAE, or Australia.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <WhatsAppCTA
                  text={page.ctaText}
                  message={page.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${page.slug}-bottom-whatsapp`}
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors"
                >
                  Send Brief
                </Link>
              </div>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: page.h1,
              description: page.metaDescription,
              url: `${CONTACT.baseUrl}/${page.slug}`,
              provider: {
                '@type': 'ProfessionalService',
                name: 'Vijay Gopal Shrinath — Freelance Web & App Developer',
                url: CONTACT.baseUrl,
                telephone: CONTACT.phone,
                email: CONTACT.email,
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Pune',
                  addressRegion: 'Maharashtra',
                  addressCountry: 'IN',
                },
              },
              areaServed: page.targetRegions.map((region) => ({
                '@type': 'Country',
                name: region,
              })),
            }),
          }}
        />
      </main>
      <Footer />
      <WhatsAppCTA variant="floating" message={page.whatsappMessage} />
    </div>
  );
}

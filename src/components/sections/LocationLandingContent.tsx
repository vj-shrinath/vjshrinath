import Link from 'next/link';
import { MapPin, CheckCircle, ArrowRight, Building2 } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectCard from '@/components/shared/ProjectCard';
import DynamicFAQSection from '@/components/sections/DynamicFAQSection';
import { CONTACT, projects, services } from '@/data/portfolio';
import { type CitySeoPage, getCitySeoPageBySlug, globalSeoPages } from '@/data/seo-pages';

interface LocationLandingContentProps {
  page: CitySeoPage;
}

export default function LocationLandingContent({ page }: LocationLandingContentProps) {
  const matchedProjects = projects.filter((p) => page.relatedProjectTitles.includes(p.title));
  const nearbyCities = page.nearbyCitySlugs
    .map((slug) => getCitySeoPageBySlug(slug))
    .filter((c): c is CitySeoPage => Boolean(c));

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
                { label: 'Maharashtra Locations', href: '/#service-areas' },
                { label: page.city },
              ]}
            />

            <div className="max-w-3xl">
              <p className="text-xs font-mono text-[#7a8296] flex items-center gap-2 mb-4">
                <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                <span>{page.region}</span>
              </p>

              <h1 className="text-4xl md:text-5xl font-semibold font-headline mb-5 tracking-[-0.02em] text-[#eef0f5] leading-[1.1]">
                {page.h1}
              </h1>

              <p className="text-lg text-[#a3a9b8] leading-relaxed mb-4">
                {page.heroSubtext}
              </p>

              <p className="text-base text-[#7a8296] leading-relaxed mb-8">
                {page.localContext}
              </p>

              <div className="flex flex-wrap gap-4">
                <WhatsAppCTA
                  text={`Discuss Your ${page.city} Project`}
                  message={page.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${page.slug}-hero-whatsapp`}
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors whitespace-nowrap"
                >
                  <span>Send Project Enquiry</span>
                  <ArrowRight className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Local Industries */}
        <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-3">
                Solutions Built for {page.city} Businesses
              </h2>
              <p className="text-[#a3a9b8] text-sm md:text-base leading-relaxed">
                Websites, web applications, and mobile apps engineered for local search visibility and customer conversions in {page.city}.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {page.localIndustries.map((item, i) => (
                <div key={i} className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-semibold text-base text-[#eef0f5] font-headline">{item.sector}</h3>
                  </div>
                  <p className="text-[#a3a9b8] text-sm leading-relaxed">{item.solution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
                Why Work With Me for Your {page.city} Project
              </h2>
              <ul className="space-y-3">
                {page.whyChooseLocal.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 shrink-0" strokeWidth={1.75} />
                    <span className="text-[#eef0f5] text-sm md:text-base leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Relevant Projects */}
        {matchedProjects.length > 0 && (
          <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
                Relevant Work &amp; Case Studies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchedProjects.map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Core Services */}
        <section className="py-16 bg-[#0b0d14]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
              Development Services Available in {page.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="flex items-center gap-3.5 p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-[#a3a9b8] group-hover:text-primary transition-colors" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-sm text-[#eef0f5] group-hover:text-white truncate">{s.shortTitle}</h3>
                      <p className="text-xs text-[#7a8296] truncate">{s.primaryKeyword}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <DynamicFAQSection
          faqs={page.faqs}
          title={`${page.city} Web Development FAQs`}
          subtitle={`Common questions from businesses in ${page.city}, Maharashtra.`}
        />

        {/* Nearby Maharashtra Cities + Pan-India/Global */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            {nearbyCities.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">
                  Nearby Maharashtra Service Areas
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {nearbyCities.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] text-sm font-medium text-[#eef0f5] transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#7a8296]" strokeWidth={1.5} />
                      <span>{c.city}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">
                Pan-India &amp; Global Solutions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {globalSeoPages.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}`}
                    className="p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors text-sm font-medium text-[#eef0f5]"
                  >
                    {g.shortTitle}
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
                  Need a website or app in {page.city}?
                </h2>
                <p className="text-base text-[#a3a9b8]">
                  Message me directly on WhatsApp or submit your project brief for a clear timeline and estimate.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <WhatsAppCTA
                  text={`Start Your ${page.city} Project`}
                  message={page.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${page.slug}-bottom-whatsapp`}
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors"
                >
                  Send Enquiry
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
              '@type': 'ProfessionalService',
              name: `Vijay Shrinath — Web Developer in ${page.city}`,
              description: page.metaDescription,
              url: `${CONTACT.baseUrl}/${page.slug}`,
              telephone: CONTACT.phone,
              email: CONTACT.email,
              image: `${CONTACT.baseUrl}/profile-photo.jpeg`,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              areaServed: [
                { '@type': 'City', name: page.city },
                { '@type': 'State', name: 'Maharashtra' },
                { '@type': 'Country', name: 'India' },
              ],
              founder: {
                '@type': 'Person',
                name: 'Vijay Gopal Shrinath',
                url: CONTACT.baseUrl,
              },
              sameAs: [CONTACT.github, CONTACT.linkedin, CONTACT.instagram],
            }),
          }}
        />
      </main>
      <Footer />
      <WhatsAppCTA variant="floating" message={page.whatsappMessage} />
    </div>
  );
}

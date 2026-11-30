import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectCard from '@/components/shared/ProjectCard';
import LocationLandingContent from '@/components/sections/LocationLandingContent';
import GlobalLandingContent from '@/components/sections/GlobalLandingContent';
import { services, getServiceBySlug, getProjectsByService, CONTACT } from '@/data/portfolio';
import { citySeoPages, globalSeoPages, getCitySeoPageBySlug, getGlobalSeoPageBySlug, ALL_SEO_AREA_SERVED } from '@/data/seo-pages';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function generateStaticParams() {
  return [
    ...services.map((service) => ({ slug: service.slug })),
    ...citySeoPages.map((city) => ({ slug: city.slug })),
    ...globalSeoPages.map((globalPage) => ({ slug: globalPage.slug })),
  ];
}

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      keywords: [service.primaryKeyword, ...service.secondaryKeywords],
      alternates: { canonical: `${CONTACT.baseUrl}/${service.slug}` },
      openGraph: {
        title: service.metaTitle,
        description: service.metaDescription,
        url: `${CONTACT.baseUrl}/${service.slug}`,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: service.metaTitle,
        description: service.metaDescription,
      },
    };
  }

  const cityPage = getCitySeoPageBySlug(resolvedParams.slug);
  if (cityPage) {
    return {
      title: cityPage.metaTitle,
      description: cityPage.metaDescription,
      keywords: [cityPage.primaryKeyword, ...cityPage.secondaryKeywords],
      alternates: { canonical: `${CONTACT.baseUrl}/${cityPage.slug}` },
      openGraph: {
        title: cityPage.metaTitle,
        description: cityPage.metaDescription,
        url: `${CONTACT.baseUrl}/${cityPage.slug}`,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: cityPage.metaTitle,
        description: cityPage.metaDescription,
      },
    };
  }

  const globalPage = getGlobalSeoPageBySlug(resolvedParams.slug);
  if (globalPage) {
    return {
      title: globalPage.metaTitle,
      description: globalPage.metaDescription,
      keywords: [globalPage.primaryKeyword, ...globalPage.secondaryKeywords],
      alternates: { canonical: `${CONTACT.baseUrl}/${globalPage.slug}` },
      openGraph: {
        title: globalPage.metaTitle,
        description: globalPage.metaDescription,
        url: `${CONTACT.baseUrl}/${globalPage.slug}`,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: globalPage.metaTitle,
        description: globalPage.metaDescription,
      },
    };
  }

  return {};
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;

  const cityPage = getCitySeoPageBySlug(resolvedParams.slug);
  if (cityPage) {
    return <LocationLandingContent page={cityPage} />;
  }

  const globalPage = getGlobalSeoPageBySlug(resolvedParams.slug);
  if (globalPage) {
    return <GlobalLandingContent page={globalPage} />;
  }

  const service = getServiceBySlug(resolvedParams.slug);
  if (!service) notFound();

  const relatedProjects = getProjectsByService(service.slug);
  const otherServices = services.filter((s) => s.slug !== service.slug);
  const Icon = service.icon;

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
                { label: 'Services', href: '/#services' },
                { label: service.title },
              ]}
            />

            <div className="max-w-3xl">
              <div className="w-10 h-10 rounded-lg bg-[#11141c] border border-white/[0.08] flex items-center justify-center mb-5">
                <Icon className="h-5 w-5 text-[#a3a9b8]" strokeWidth={1.5} />
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold font-headline mb-5 tracking-[-0.02em] text-[#eef0f5] leading-[1.1]">
                {service.h1}
              </h1>
              <p className="text-lg text-[#a3a9b8] leading-relaxed mb-8">
                {service.heroSubtext}
              </p>
              <div className="flex flex-wrap gap-4">
                <WhatsAppCTA
                  text={service.ctaText}
                  message={service.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${service.slug}-hero-whatsapp`}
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

        {/* Who Is This For */}
        <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-6">
                Who Is This For
              </h2>
              <ul className="space-y-3">
                {service.whoIsItFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]">
                    <CheckCircle className="h-4 w-4 text-primary mt-1 shrink-0" strokeWidth={1.75} />
                    <span className="text-[#eef0f5] text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Problems Solved */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
              Problems I Solve
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
              {service.problemsSolved.map((problem, i) => (
                <div key={i} className="p-5 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <p className="text-sm md:text-base text-[#a3a9b8]">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What I Deliver */}
        <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
              What You Get
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]">
                  <CheckCircle className="h-4 w-4 text-primary mt-1 shrink-0" strokeWidth={1.75} />
                  <span className="text-sm md:text-base text-[#eef0f5]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-16 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-4">
              Technologies
            </h2>
            <p className="text-sm md:text-base font-mono text-[#a3a9b8] flex flex-wrap items-center gap-x-3 gap-y-2">
              {service.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  {idx > 0 && <span className="text-[#7a8296]" aria-hidden="true">·</span>}
                  <span>{tech}</span>
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="py-16 bg-[#0e1119] border-b border-white/[0.06]">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-8">
                Relevant Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.slice(0, 3).map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-20 bg-[#0b0d14] border-b border-white/[0.06]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="p-8 md:p-10 rounded-2xl bg-[#11141c] border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold font-headline text-[#eef0f5] mb-2">
                  Ready to get started?
                </h2>
                <p className="text-base text-[#a3a9b8]">
                  Reach out on WhatsApp or send your project brief for a direct estimate.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <WhatsAppCTA
                  text={service.ctaText}
                  message={service.whatsappMessage}
                  variant="primary"
                  size="lg"
                  id={`${service.slug}-bottom-whatsapp`}
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors"
                >
                  Send Project Enquiry
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="py-16 bg-[#0e1119]">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold font-headline text-[#eef0f5] mb-8">
              Other Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherServices.map((s) => {
                const SIcon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="flex items-center gap-3.5 p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <SIcon className="h-4 w-4 text-[#a3a9b8] group-hover:text-primary transition-colors" strokeWidth={1.5} />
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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              description: service.metaDescription,
              provider: {
                '@type': 'Person',
                name: 'Vijay Gopal Shrinath',
                url: CONTACT.baseUrl,
              },
              areaServed: ALL_SEO_AREA_SERVED.map((area) => ({
                '@type': 'Place',
                name: area,
              })),
              url: `${CONTACT.baseUrl}/${service.slug}`,
            }),
          }}
        />
      </main>
      <Footer />
      <WhatsAppCTA variant="floating" message={service.whatsappMessage} />
    </div>
  );
}

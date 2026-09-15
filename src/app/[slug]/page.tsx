import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectCard from '@/components/shared/ProjectCard';
import SectionTitle from '@/components/shared/SectionTitle';
import FAQSection from '@/components/sections/FAQSection';
import { services, getServiceBySlug, getProjectsByService, CONTACT, homepageFaqs } from '@/data/portfolio';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Static page generation for all service slugs
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Prevent Next.js from trying to dynamically generate unknown slugs (like /sw.js)
export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${CONTACT.baseUrl}/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${CONTACT.baseUrl}/${service.slug}`,
      type: 'website',
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);
  if (!service) notFound();

  const relatedProjects = getProjectsByService(service.slug);
  const otherServices = services.filter(s => s.slug !== service.slug);
  const Icon = service.icon;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-28">
        {/* Hero */}
        <section className="pb-16 relative overflow-hidden">
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/15 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent/15 rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Breadcrumbs items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/#services' },
              { label: service.title },
            ]} />

            <div className="max-w-4xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-headline mb-6 tracking-tight text-white">
                {service.h1}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-10">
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
                  className="inline-flex items-center justify-center gap-2 h-14 px-8 text-base rounded-full border border-primary/20 text-foreground hover:bg-primary/5 font-medium transition-all"
                >
                  Send Project Enquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Who Is This For */}
        <section className="py-16 bg-indigo-50 dark:bg-indigo-900/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold font-headline mb-8">Who Is This For?</h2>
              <ul className="space-y-4">
                {service.whoIsItFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Problems Solved */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold font-headline mb-8">Problems I Solve</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.problemsSolved.map((problem, i) => (
                  <div key={i} className="p-6 rounded-2xl glass-dark border border-white/5">
                    <p className="text-foreground">{problem}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What I Deliver */}
        <section className="py-16 bg-indigo-50 dark:bg-indigo-900/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold font-headline mb-8">What You Get</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-primary/5 transition-colors">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold font-headline mb-8">Technologies</h2>
              <div className="flex flex-wrap gap-3">
                {service.technologies.map((tech) => (
                  <span key={tech} className="px-5 py-2.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="py-16 bg-indigo-50 dark:bg-indigo-900/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold font-headline mb-10 text-center">Relevant Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {relatedProjects.slice(0, 3).map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-black font-headline mb-6">
              Ready to get started?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Let&apos;s discuss your project. Reach out on WhatsApp for a quick conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <WhatsAppCTA
                text={service.ctaText}
                message={service.whatsappMessage}
                variant="primary"
                size="lg"
                id={`${service.slug}-bottom-whatsapp`}
              />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 h-14 px-8 text-base rounded-full border border-primary/20 text-foreground hover:bg-primary/5 font-medium transition-all"
              >
                Send Project Enquiry
              </Link>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="py-16 bg-indigo-50 dark:bg-indigo-900/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold font-headline mb-8 text-center">Other Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {otherServices.map((s) => {
                const SIcon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="flex items-center gap-4 p-5 rounded-2xl glass-dark border border-white/5 hover:border-primary/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                      <SIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white group-hover:text-primary transition-colors">{s.shortTitle}</h3>
                      <p className="text-xs text-muted-foreground">{s.primaryKeyword}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Service Schema */}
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
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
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

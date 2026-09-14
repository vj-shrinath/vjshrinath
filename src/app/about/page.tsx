import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import Image from 'next/image';
import Link from 'next/link';
import { CONTACT, WHATSAPP_MESSAGES, skillsData, certifications, services } from '@/data/portfolio';
import { Github, Linkedin, Mail, MapPin, ArrowRight, BadgeCheck, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Vijay Shrinath — Freelance Web Developer in India',
  description: 'Learn about Vijay Gopal Shrinath, a freelance web developer based in Pune, India. Specializing in React, Next.js, Flutter, and full-stack development for businesses and startups.',
  alternates: {
    canonical: `${CONTACT.baseUrl}/about`,
  },
  openGraph: {
    title: 'About Vijay Shrinath — Freelance Web Developer',
    description: 'Freelance web developer based in Pune, India. Specializing in React, Next.js, Flutter, and full-stack development.',
    url: `${CONTACT.baseUrl}/about`,
  },
};

export default function AboutPage() {
  const allTechnologies = [
    ...skillsData.frontend.map(s => s.name),
    ...skillsData.backend.map(s => s.name),
    ...skillsData.databases.map(s => s.name),
    ...skillsData.tools.filter(s => !['VS Code', 'Git & GitHub', 'Figma', 'Jest / RTL'].includes(s.name)).map(s => s.name),
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-28">
        <section className="pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[
              { label: 'Home', href: '/' },
              { label: 'About' },
            ]} />

            <div className="max-w-4xl mx-auto">
              {/* Profile Header */}
              <div className="flex flex-col md:flex-row items-start gap-8 mb-16">
                <div className="flex-shrink-0">
                  <div className="relative p-1 rounded-2xl bg-gradient-to-tr from-primary/50 to-accent/50">
                    <Image
                      src="/profile-photo.jpeg"
                      alt="Vijay Gopal Shrinath"
                      width={200}
                      height={200}
                      className="rounded-xl border-4 border-background object-cover"
                      priority
                    />
                  </div>
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-black font-headline mb-4 tracking-tight">
                    Vijay Gopal Shrinath
                  </h1>
                  <p className="text-lg text-primary font-semibold mb-2">Freelance Web Developer</p>
                  <p className="flex items-center gap-2 text-muted-foreground mb-6">
                    <MapPin className="h-4 w-4" /> {CONTACT.location}
                  </p>
                  <div className="flex items-center gap-4">
                    <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="GitHub">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="LinkedIn">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={`mailto:${CONTACT.email}`} className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="Email">
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* About Content */}
              <div className="prose prose-lg prose-invert max-w-none mb-16 space-y-6">
                <h2 className="text-2xl font-bold font-headline">Who I Am</h2>
                <p>
                  I&apos;m a freelance web developer based in Pune, Maharashtra, India. I build websites, web applications, and mobile apps for businesses, startups, and founders — working with clients across India and internationally.
                </p>

                <h2 className="text-2xl font-bold font-headline">What I Do</h2>
                <p>
                  My core work is custom web development — from business websites and landing pages to full-stack web applications, SaaS products, and cross-platform mobile apps. I work across the full stack: frontend interfaces with React and Next.js, backend APIs with Node.js, databases with PostgreSQL, MongoDB, Firebase, and Supabase, and mobile apps with Flutter.
                </p>
                <p>
                  Because I understand technical SEO, I build websites with search visibility, performance, and conversion in mind from the beginning. This means your site is designed to rank well and convert visitors, not just look good.
                </p>

                <h2 className="text-2xl font-bold font-headline">How I Work</h2>
                <p>
                  Every project starts with understanding what you need to achieve — your business goals, your users, and your constraints. From there, I plan the architecture and technology, develop the product with clean and maintainable code, test everything thoroughly, and handle deployment.
                </p>
                <p>
                  I work directly with clients — no project managers, no handoffs. This means clear communication, fast iteration, and full accountability. I&apos;m comfortable working across time zones with async communication for international projects.
                </p>

                <h2 className="text-2xl font-bold font-headline">Who I Work With</h2>
                <p>
                  I work with businesses, startups, founders, and organizations that need serious development work. Whether you&apos;re building your first website, launching an MVP, or scaling an existing product, I bring the same level of care and quality to every project.
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold font-headline mb-6">Technology Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {allTechnologies.map(tech => (
                    <span key={tech} className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold font-headline mb-6">Certifications</h2>
                <div className="space-y-4">
                  {certifications.map((cert, i) => (
                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl glass-dark border border-white/5">
                      <BadgeCheck className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-bold text-white">{cert.title}</h3>
                        <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.date}</p>
                      </div>
                      {cert.url !== '#' && (
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors flex-shrink-0" aria-label={`Verify ${cert.title} credential`}>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Services Links */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold font-headline mb-6">Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map(s => {
                    const Icon = s.icon;
                    return (
                      <Link
                        key={s.slug}
                        href={`/${s.slug}`}
                        className="flex items-center gap-3 p-4 rounded-xl glass-dark border border-white/5 hover:border-primary/20 transition-all group"
                      >
                        <Icon className="h-5 w-5 text-primary" />
                        <span className="text-white group-hover:text-primary transition-colors font-medium">{s.title}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* CTA */}
              <div className="text-center p-10 rounded-3xl glass-dark border border-white/5">
                <h2 className="text-2xl font-bold font-headline mb-4">Let&apos;s work together</h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  If you have a project in mind, I&apos;d be happy to discuss it.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <WhatsAppCTA
                    text="Start a Project"
                    message={WHATSAPP_MESSAGES.general}
                    variant="primary"
                    size="md"
                    id="about-whatsapp-cta"
                  />
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-primary/20 text-foreground hover:bg-primary/5 font-medium transition-all text-base"
                  >
                    Send Project Enquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppCTA variant="floating" message={WHATSAPP_MESSAGES.general} />
    </div>
  );
}

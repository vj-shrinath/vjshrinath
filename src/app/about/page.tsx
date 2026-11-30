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
    ...skillsData.frontend.map((s) => s.name),
    ...skillsData.backend.map((s) => s.name),
    ...skillsData.databases.map((s) => s.name),
    ...skillsData.tools
      .filter((s) => !['VS Code', 'Git & GitHub', 'Figma', 'Jest / RTL'].includes(s.name))
      .map((s) => s.name),
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0d14]">
      <Header />
      <main className="flex-grow pt-24">
        <section className="pb-20 pt-6">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'About' },
              ]}
            />

            {/* Profile Header */}
            <div className="flex flex-col md:flex-row items-start gap-8 mb-14 pb-10 border-b border-white/[0.08]">
              <div className="shrink-0">
                <div className="p-1.5 rounded-2xl bg-[#11141c] border border-white/[0.08]">
                  <Image
                    src="/profile-photo.jpeg"
                    alt="Vijay Gopal Shrinath"
                    width={160}
                    height={160}
                    className="rounded-xl object-cover"
                    priority
                  />
                </div>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-semibold font-headline mb-2 tracking-[-0.02em] text-[#eef0f5]">
                  Vijay Gopal Shrinath
                </h1>
                <p className="text-base text-primary font-medium mb-2">Freelance Web &amp; App Developer</p>
                <p className="flex items-center gap-2 text-sm text-[#a3a9b8] mb-5">
                  <MapPin className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
                  <span>{CONTACT.location}</span>
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="max-w-none mb-14 space-y-8 text-[#a3a9b8] text-base leading-relaxed">
              <div className="space-y-3">
                <h2 className="text-xl font-semibold font-headline text-[#eef0f5]">Who I Am</h2>
                <p>
                  I am a freelance web developer based in Pune, Maharashtra, India. I build websites, web applications, and mobile apps for businesses, startups, and founders across Maharashtra, India, and internationally.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold font-headline text-[#eef0f5]">What I Do</h2>
                <p>
                  My core work is custom web and app development — from business websites and landing pages to full-stack web applications, SaaS MVPs, and cross-platform mobile apps. I work with React and Next.js on the frontend, Node.js and REST APIs on the backend, PostgreSQL, MongoDB, Firebase, and Supabase for data, and Flutter for mobile.
                </p>
                <p>
                  Technical SEO, Core Web Vitals, and clean information architecture are built in from the start so sites are engineered to rank and convert, not just look presentable.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold font-headline text-[#eef0f5]">How I Work</h2>
                <p>
                  Every engagement starts by understanding your business goals, target users, and constraints. From there, I plan the architecture, write maintainable TypeScript or Dart code, test thoroughly across devices, and handle production deployment.
                </p>
                <p>
                  You work directly with the engineer building your project — clear communication, regular live staging links, and flexible overlap for international teams.
                </p>
              </div>
            </div>

            {/* Technologies */}
            <div className="mb-14 pb-10 border-b border-white/[0.08]">
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-4">Technology Stack</h2>
              <p className="text-sm font-mono text-[#a3a9b8] flex flex-wrap items-center gap-x-3 gap-y-2">
                {allTechnologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 && <span className="text-[#7a8296]" aria-hidden="true">·</span>}
                    <span>{tech}</span>
                  </span>
                ))}
              </p>
            </div>

            {/* Certifications */}
            <div className="mb-14">
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-5">Certifications</h2>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-[#11141c] border border-white/[0.08]"
                  >
                    <BadgeCheck className="h-4 w-4 text-[#a3a9b8] mt-1 shrink-0" strokeWidth={1.5} />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm md:text-base text-[#eef0f5]">{cert.title}</h3>
                      <p className="text-xs text-[#7a8296] mt-0.5">
                        {cert.issuer} · <span className="font-mono tabular-nums">{cert.date}</span>
                      </p>
                    </div>
                    {cert.url !== '#' && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-[#eef0f5] transition-colors shrink-0 p-1"
                        aria-label={`Verify ${cert.title} credential`}
                      >
                        <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Services Links */}
            <div className="mb-14">
              <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-5">Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((s) => {
                  const Icon = s.icon;
                  return (
                    <Link
                      key={s.slug}
                      href={`/${s.slug}`}
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors group"
                    >
                      <Icon className="h-4 w-4 text-[#a3a9b8] group-hover:text-primary transition-colors" strokeWidth={1.5} />
                      <span className="text-sm font-medium text-[#eef0f5]">{s.title}</span>
                      <ArrowRight className="h-4 w-4 text-[#7a8296] ml-auto group-hover:text-[#eef0f5] transition-colors" strokeWidth={1.5} />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 rounded-2xl bg-[#11141c] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-semibold font-headline text-[#eef0f5] mb-1">Work together</h2>
                <p className="text-sm text-[#a3a9b8]">
                  Have a project in mind? Share your goals for a direct reply.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <WhatsAppCTA
                  text="Start a Project"
                  message={WHATSAPP_MESSAGES.general}
                  variant="primary"
                  size="md"
                  id="about-whatsapp-cta"
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] font-medium transition-colors text-sm"
                >
                  Send Enquiry
                </Link>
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

import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import WebVitalsSection from '@/components/sections/WebVitalsSection';
import WhyMeSection from '@/components/sections/WhyMeSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import RecommendationsSection from '@/components/sections/RecommendationsSection';
import FAQSection from '@/components/sections/FAQSection';
import ServiceAreasSection from '@/components/sections/ServiceAreasSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import ContactSection from '@/components/sections/ContactSection';
import ScrollReveal from '@/components/shared/ScrollReveal';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Freelance Web Developer in India | Vijay Shrinath',
  description: 'Hire a freelance web developer in India. I build fast, scalable websites, web applications, and mobile apps for businesses, startups, and founders. React, Next.js, Flutter, and full-stack development.',
  alternates: {
    canonical: 'https://vjshrinath.pages.dev',
  },
  openGraph: {
    title: 'Freelance Web Developer in India | Vijay Shrinath',
    description: 'I build fast, scalable websites and web applications for businesses and startups. Custom web development, React, Next.js, Flutter, and full-stack solutions.',
    url: 'https://vjshrinath.pages.dev',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* 1. Hero */}
        <HeroSection />
        {/* 2. Services */}
        <ScrollReveal>
          <ServicesSection />
        </ScrollReveal>
        {/* 3. Selected Projects */}
        <ScrollReveal>
          <ProjectsSection />
        </ScrollReveal>
        {/* 4. Core Web Vitals & SEO Health */}
        <ScrollReveal>
          <WebVitalsSection />
        </ScrollReveal>
        {/* 5. Why Work With Me */}
        <ScrollReveal>
          <WhyMeSection />
        </ScrollReveal>
        {/* 5. Technology Stack */}
        <ScrollReveal>
          <SkillsSection />
        </ScrollReveal>
        {/* 6. Development Process */}
        <ScrollReveal>
          <ProcessSection />
        </ScrollReveal>
        {/* 7. Certifications */}
        <ScrollReveal>
          <CertificationsSection />
        </ScrollReveal>
        {/* 8. Testimonials/Proof */}
        <ScrollReveal>
          <RecommendationsSection />
        </ScrollReveal>
        {/* 9. FAQ */}
        <ScrollReveal>
          <FAQSection />
        </ScrollReveal>
        {/* 10. Maharashtra, India & Global Service Areas */}
        <ScrollReveal>
          <ServiceAreasSection />
        </ScrollReveal>
        {/* 11. Final CTA */}
        <ScrollReveal>
          <FinalCTASection />
        </ScrollReveal>
        {/* 12. Contact */}
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
      <Footer />
      {/* Floating WhatsApp CTA for mobile */}
      <WhatsAppCTA 
        variant="floating" 
        message={WHATSAPP_MESSAGES.general}
      />
    </div>
  );
}

import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import WhyMeSection from '@/components/sections/WhyMeSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import RecommendationsSection from '@/components/sections/RecommendationsSection';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import ContactSection from '@/components/sections/ContactSection';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Freelance Web Developer in India | Vijay Shrinath',
  description: 'Hire a freelance web developer in India. I build fast, scalable websites, web applications, and mobile apps for businesses, startups, and founders. React, Next.js, Flutter, and full-stack development.',
  alternates: {
    canonical: 'https://vjshrinath.vercel.app',
  },
  openGraph: {
    title: 'Freelance Web Developer in India | Vijay Shrinath',
    description: 'I build fast, scalable websites and web applications for businesses and startups. Custom web development, React, Next.js, Flutter, and full-stack solutions.',
    url: 'https://vjshrinath.vercel.app',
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
        <ServicesSection />
        {/* 3. Selected Projects */}
        <ProjectsSection />
        {/* 4. Why Work With Me */}
        <WhyMeSection />
        {/* 5. Technology Stack */}
        <SkillsSection />
        {/* 6. Development Process */}
        <ProcessSection />
        {/* 7. Certifications */}
        <CertificationsSection />
        {/* 8. Testimonials/Proof */}
        <RecommendationsSection />
        {/* 9. FAQ */}
        <FAQSection />
        {/* 10. Final CTA */}
        <FinalCTASection />
        {/* 11. Contact */}
        <ContactSection />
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

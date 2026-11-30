import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import ContactSection from '@/components/sections/ContactSection';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { CONTACT, WHATSAPP_MESSAGES } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Contact — Hire a Freelance Web Developer',
  description: 'Get in touch to discuss your web development, mobile app, or custom software project. Reach out on WhatsApp or send a project enquiry form.',
  alternates: {
    canonical: `${CONTACT.baseUrl}/contact`,
  },
  openGraph: {
    title: 'Contact Vijay Shrinath — Freelance Web Developer',
    description: 'Get in touch to discuss your web development or app project.',
    url: `${CONTACT.baseUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0d14]">
      <Header />
      <main className="flex-grow pt-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
          ]} />
        </div>
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppCTA variant="floating" message={WHATSAPP_MESSAGES.general} />
    </div>
  );
}

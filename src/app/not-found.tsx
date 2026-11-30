import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';
import { ArrowLeft, Home, Briefcase, FolderOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0d14]">
      <Header />
      <main className="flex-grow flex items-center justify-center pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-lg mx-auto">
            <p className="text-6xl font-mono font-semibold text-[#7a8296] mb-4 tabular-nums">404</p>
            <h1 className="text-3xl md:text-4xl font-semibold font-headline text-[#eef0f5] mb-3">
              Page Not Found
            </h1>
            <p className="text-base text-[#a3a9b8] mb-8">
              The page you are looking for does not exist or has moved.
            </p>

            <div className="flex flex-col gap-2.5 max-w-sm mx-auto mb-8">
              <Link
                href="/"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors text-[#eef0f5]"
              >
                <Home className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link
                href="/#services"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors text-[#eef0f5]"
              >
                <Briefcase className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                <span className="text-sm font-medium">Services</span>
              </Link>
              <Link
                href="/#projects"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors text-[#eef0f5]"
              >
                <FolderOpen className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                <span className="text-sm font-medium">Projects</span>
              </Link>
            </div>

            <WhatsAppCTA
              text="Start a Project"
              message={WHATSAPP_MESSAGES.general}
              variant="primary"
              size="md"
              id="404-whatsapp-cta"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

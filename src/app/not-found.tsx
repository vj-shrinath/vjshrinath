import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';
import { ArrowLeft, Home, Briefcase, FolderOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-lg mx-auto">
            <p className="text-8xl font-black font-headline text-primary/20 mb-4">404</p>
            <h1 className="text-3xl md:text-4xl font-black font-headline mb-4">
              Page Not Found
            </h1>
            <p className="text-lg text-muted-foreground mb-10">
              The page you&apos;re looking for doesn&apos;t exist or has been moved. Here are some helpful links:
            </p>

            <div className="flex flex-col gap-3 max-w-sm mx-auto mb-10">
              <Link
                href="/"
                className="flex items-center gap-3 p-4 rounded-2xl glass-dark border border-white/5 hover:border-primary/20 transition-all group"
              >
                <Home className="h-5 w-5 text-primary" />
                <span className="text-white group-hover:text-primary transition-colors font-medium">Home</span>
              </Link>
              <Link
                href="/#services"
                className="flex items-center gap-3 p-4 rounded-2xl glass-dark border border-white/5 hover:border-primary/20 transition-all group"
              >
                <Briefcase className="h-5 w-5 text-primary" />
                <span className="text-white group-hover:text-primary transition-colors font-medium">Services</span>
              </Link>
              <Link
                href="/#projects"
                className="flex items-center gap-3 p-4 rounded-2xl glass-dark border border-white/5 hover:border-primary/20 transition-all group"
              >
                <FolderOpen className="h-5 w-5 text-primary" />
                <span className="text-white group-hover:text-primary transition-colors font-medium">Projects</span>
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

import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import Link from 'next/link';
import { CONTACT, services } from '@/data/portfolio';
import { WhatsAppSvg } from '@/components/shared/WhatsAppCTA';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-background border-t border-white/5" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-black font-headline text-white mb-3">
              Vijay<span className="text-primary">.</span>S
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed mb-4">
              Freelance web developer in Pune, India. Building fast, scalable websites and applications for businesses and startups.
            </p>
            <div className="flex items-center space-x-3">
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="GitHub profile">
                <Github size={18} />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="LinkedIn profile">
                <Linkedin size={18} />
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="Instagram profile">
                <Instagram size={18} />
              </a>
              <a href={CONTACT.whatsappUrl()} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="WhatsApp">
                <WhatsAppSvg className="w-[18px] h-[18px]" />
              </a>
              <a href={`mailto:${CONTACT.email}`} className="p-2.5 rounded-full glass-dark hover:bg-primary/20 hover:text-primary transition-all" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4">Services</h3>
            <nav aria-label="Footer services navigation">
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/${service.slug}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4">Quick Links</h3>
            <nav aria-label="Footer quick links navigation">
              <ul className="space-y-2.5">
                <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projects</Link></li>
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                <li>
                  <a href={CONTACT.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Resume
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Vijay Gopal Shrinath. All rights reserved.
          </p>
          <p className="text-[10px] text-muted-foreground/50 uppercase tracking-widest font-bold">
            Built with Next.js & React
          </p>
        </div>
      </div>
    </footer>
  );
}

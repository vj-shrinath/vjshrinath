import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import Link from 'next/link';
import { CONTACT, services } from '@/data/portfolio';
import { citySeoPages, globalSeoPages } from '@/data/seo-pages';
import { WhatsAppSvg } from '@/components/shared/WhatsAppCTA';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-[#0b0d14] border-t border-white/[0.08]" role="contentinfo">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-lg font-semibold font-headline text-[#eef0f5] mb-3">
              Vijay Shrinath
            </h2>
            <p className="text-[#a3a9b8] text-sm max-w-xs leading-relaxed mb-5">
              Freelance web developer in Pune, India. Serving businesses across Maharashtra, India, and remote clients globally.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={CONTACT.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppSvg className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="w-9 h-9 rounded-lg bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5] mb-4">Services</h3>
            <nav aria-label="Footer services navigation">
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}`}
                      className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Global & Maharashtra Hubs */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5] mb-4">Solutions &amp; Maharashtra</h3>
            <nav aria-label="Footer global and local SEO navigation">
              <ul className="space-y-2">
                {globalSeoPages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/${page.slug}`}
                      className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors"
                    >
                      {page.shortTitle}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                    {citySeoPages.slice(0, 8).map((c) => (
                      <Link
                        key={c.slug}
                        href={`/${c.slug}`}
                        className="text-xs text-[#7a8296] hover:text-[#eef0f5] transition-colors"
                      >
                        {c.city}
                      </Link>
                    ))}
                  </div>
                </li>
              </ul>
            </nav>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5] mb-4">Quick Links</h3>
            <nav aria-label="Footer quick links navigation">
              <ul className="space-y-2.5">
                <li><Link href="/" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">Home</Link></li>
                <li><Link href="/#projects" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">Projects</Link></li>
                <li><Link href="/#service-areas" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">Service Areas</Link></li>
                <li><Link href="/about" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">About</Link></li>
                <li><Link href="/contact" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">Contact</Link></li>
                <li>
                  <a href={CONTACT.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#a3a9b8] hover:text-[#eef0f5] transition-colors">
                    Resume
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7a8296]">
          <p className="tabular-nums">&copy; {currentYear} Vijay Gopal Shrinath. All rights reserved.</p>
          <p>Pune, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}

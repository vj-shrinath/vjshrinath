"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { services, WHATSAPP_MESSAGES } from '@/data/portfolio';

const navItems = [
  { label: 'Projects', href: '/#projects' },
  {
    label: 'Services',
    href: '/#services',
    children: services.map((s) => ({ label: s.shortTitle, href: `/${s.slug}` })),
  },
  { label: 'Locations', href: '/#service-areas' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-[90] border-b transition-colors duration-150',
        isScrolled
          ? 'bg-[#0b0d14]/95 border-white/[0.08] backdrop-blur-md'
          : 'bg-[#0b0d14]/80 border-white/[0.06] backdrop-blur-sm'
      )}
      role="banner"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-lg font-headline font-semibold tracking-tight text-[#eef0f5] hover:text-white transition-colors whitespace-nowrap shrink-0"
          aria-label="Vijay Shrinath — Home"
        >
          Vijay Shrinath
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <div key={item.label} className="relative">
              {item.children ? (
                <div
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className="py-2 text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="true"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-[#7a8296]" strokeWidth={1.5} />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 pt-2 w-56 z-50">
                      <div className="bg-[#11141c] border border-white/[0.08] rounded-xl p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeMenu}
                            className="block px-3 py-2 text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28] rounded-lg transition-colors whitespace-nowrap"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className="py-2 text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-colors whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <WhatsAppCTA
            text="Start a Project"
            message={WHATSAPP_MESSAGES.general}
            variant="primary"
            size="sm"
            id="navbar-whatsapp-cta"
          />
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#eef0f5] hover:bg-[#1a1e28] rounded-lg h-10 w-10"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="lg:hidden border-t border-white/[0.08] bg-[#0b0d14] px-4 py-4"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col space-y-1 max-w-6xl mx-auto">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="w-full px-3 py-2.5 text-sm font-medium text-[#eef0f5] hover:bg-[#11141c] rounded-lg transition-colors flex items-center justify-between"
                      aria-expanded={openDropdown === item.label}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn('h-4 w-4 text-[#7a8296] transition-transform duration-150', openDropdown === item.label && 'rotate-180')}
                        strokeWidth={1.5}
                      />
                    </button>
                    {openDropdown === item.label && (
                      <div className="pl-3 space-y-1 py-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c] rounded-lg transition-colors"
                            onClick={closeMenu}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block px-3 py-2.5 text-sm font-medium text-[#eef0f5] hover:bg-[#11141c] rounded-lg transition-colors"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-3 mt-2 border-t border-white/[0.08]">
              <WhatsAppCTA
                text="Start a Project"
                message={WHATSAPP_MESSAGES.general}
                variant="primary"
                size="md"
                id="mobile-navbar-whatsapp-cta"
                className="w-full"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

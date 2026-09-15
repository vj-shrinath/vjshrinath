"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Code, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { services, WHATSAPP_MESSAGES } from '@/data/portfolio';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  {
    label: 'Services',
    href: '/#services',
    children: services.map(s => ({ label: s.shortTitle, href: `/${s.slug}` })),
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const logoControls = useAnimation();

  useEffect(() => {
    const playLogoIntro = async () => {
      await new Promise(r => setTimeout(r, 1000));
      await logoControls.start("hover");
      await new Promise(r => setTimeout(r, 1500));
      await logoControls.start("initial");
    };
    playLogoIntro();
  }, [logoControls]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      className={cn(
        "fixed top-4 left-0 right-0 z-[90] transition-all duration-500 px-4",
        isScrolled ? "translate-y-0" : "translate-y-2"
      )}
      role="banner"
    >
      <div
        className={cn(
          "container mx-auto max-w-7xl rounded-full transition-all duration-500 border border-transparent backdrop-blur-xl",
          isScrolled ? "bg-background/40 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border-white/10 py-2" : "bg-transparent py-4"
        )}
      >
        <div className="flex items-center justify-between px-6">
          <Link href="/" onClick={closeMenu} aria-label="Vijay Shrinath — Home">
            <motion.div
              initial="initial"
              animate={logoControls}
              whileHover="hover"
              className="flex items-center space-x-2 text-xl font-headline font-black text-white group"
            >
              <div className="p-2 rounded-xl bg-primary/20 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <motion.path
                    variants={{
                      initial: { d: "M 8 6 L 2 12 L 8 18" },
                      hover: { d: "M 2 7 L 6 17 L 10 7" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                  <motion.path
                    variants={{
                      initial: { d: "M 16 6 L 22 12 L 16 18" },
                      hover: { d: "M 21 6 L 21 17 L 15 17" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                </motion.svg>
              </div>
              <span className="hidden sm:block tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                Vijay<span className="text-primary">.</span>S
              </span>
            </motion.div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <button
                    className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-full transition-all duration-300 flex items-center gap-1"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-full transition-all duration-300"
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown */}
                {item.children && (
                  <div
                    className={cn(
                      "absolute top-full left-0 mt-2 w-56 glass-card rounded-2xl p-2 shadow-2xl transition-all duration-200 z-50",
                      openDropdown === item.label ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                    )}
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-primary/20 rounded-xl transition-all"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="ml-4 pl-4 border-l border-white/10">
              <WhatsAppCTA
                text="Start a Project"
                message={WHATSAPP_MESSAGES.general}
                variant="primary"
                size="sm"
                id="navbar-whatsapp-cta"
              />
            </div>
          </nav>

          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/5 rounded-full"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-4 right-4 mt-4 glass-card rounded-3xl p-6 shadow-2xl z-50"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className="w-full px-6 py-4 text-lg font-medium text-white hover:bg-primary/20 rounded-2xl transition-all flex items-center justify-between"
                        aria-expanded={openDropdown === item.label}
                      >
                        {item.label}
                        <ChevronDown className={cn("h-4 w-4 transition-transform", openDropdown === item.label && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="block px-6 py-3 text-base text-white/70 hover:text-white hover:bg-primary/10 rounded-xl transition-all"
                                onClick={closeMenu}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-6 py-4 text-lg font-medium text-white hover:bg-primary/20 rounded-2xl transition-all"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-white/5 flex justify-center">
                <WhatsAppCTA
                  text="Start a Project"
                  message={WHATSAPP_MESSAGES.general}
                  variant="primary"
                  size="md"
                  id="mobile-navbar-whatsapp-cta"
                />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

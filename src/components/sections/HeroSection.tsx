"use client";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { CONTACT, WHATSAPP_MESSAGES } from '@/data/portfolio';

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-[100svh] flex items-center justify-center relative overflow-hidden pt-20" aria-label="Introduction">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-10 group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-primary/50 to-accent/50">
              <Image
                src="/profile-photo.jpeg"
                alt="Vijay Gopal Shrinath — Freelance Web Developer in India"
                width={160}
                height={160}
                className="rounded-full border-4 border-background object-cover shadow-2xl"
                priority
              />
            </div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-dashed border-primary/30 rounded-full pointer-events-none" 
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 font-headline tracking-tight">
              <span className="text-foreground">Vijay </span>
              <span className="text-gradient">Shrinath</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-medium tracking-wide uppercase text-muted-foreground mb-6">
              Freelance Web Developer in India
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              I build fast, scalable websites and web applications for businesses, startups, and founders — designed to convert visitors into customers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <WhatsAppCTA 
              text="Start a Project" 
              message={WHATSAPP_MESSAGES.general}
              variant="primary" 
              size="lg"
              id="hero-whatsapp-cta"
            />
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg font-medium rounded-full border-primary/20 hover:bg-primary/5 backdrop-blur-sm transition-all hover:scale-105">
              <Link href="#projects">
                View My Work <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-6 text-muted-foreground"
          >
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors p-2" aria-label="GitHub profile">
              <Github className="w-5 h-5" />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors p-2" aria-label="LinkedIn profile">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-primary transition-colors p-2" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20"
        aria-hidden="true"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}

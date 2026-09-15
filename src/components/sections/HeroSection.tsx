"use client";
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, Github, Linkedin, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectStoryViewer from '@/components/shared/ProjectStoryViewer';
import { CONTACT, WHATSAPP_MESSAGES, featuredProjects } from '@/data/portfolio';

export default function HeroSection() {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  return (
    <section id="hero" className="min-h-[100svh] flex items-center justify-center relative overflow-hidden pt-40 pb-20" aria-label="Introduction">
      {/* 3D-like Glowing Orbs Background */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-accent/20 rounded-full blur-[120px]" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wide text-foreground/90 uppercase">Available for new projects</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="relative mb-12 group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
            
            {/* Instagram-style Story Button */}
            <button 
              onClick={() => setIsStoryOpen(true)}
              className="relative p-[4px] rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-orange-500 hover:scale-105 transition-transform duration-300 shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/40 group-hover:from-pink-400 group-hover:to-orange-400"
              aria-label="View Projects Story"
            >
              <div className="p-1.5 rounded-full bg-background relative z-10 w-full h-full flex items-center justify-center">
                <Image
                  src="/profile-photo.jpeg"
                  alt="Vijay Gopal Shrinath — Freelance Web Developer in India"
                  width={180}
                  height={180}
                  className="rounded-full object-cover w-32 h-32 md:w-40 md:h-40"
                  priority
                />
              </div>
            </button>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 border border-dashed border-primary/40 rounded-full pointer-events-none" 
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center w-full max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-black leading-[1.1] mb-6 font-headline tracking-tighter drop-shadow-sm">
              <span className="text-foreground inline-block">Vijay</span>{' '}
              <span className="text-gradient inline-block">Shrinath</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-light tracking-widest uppercase text-muted-foreground mb-8">
              Freelance Web Developer
            </h2>
            
            <p className="text-lg md:text-2xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed balance-text">
              I sculpt <strong className="font-semibold text-foreground">fast, scalable websites</strong> and <strong className="font-semibold text-foreground">web applications</strong> for businesses, startups, and visionary founders — engineered to convert and scale.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 w-full max-w-md mx-auto sm:max-w-none"
          >
            <WhatsAppCTA 
              text="Start a Project" 
              message={WHATSAPP_MESSAGES.general}
              variant="primary" 
              size="lg"
              id="hero-whatsapp-cta"
              className="w-full sm:w-auto min-w-[220px]"
            />
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto min-w-[220px] h-14 px-8 text-lg font-semibold rounded-full border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-md shadow-lg transition-all hover:scale-105 hover:border-white/40">
              <Link href="#projects">
                View Showcase <ArrowRight className="ml-2 h-5 w-5 opacity-70" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center gap-8 py-4 px-8 rounded-full glass border border-white/10"
          >
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all hover:scale-110" aria-label="GitHub profile">
              <Github className="w-6 h-6" />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all hover:scale-110" aria-label="LinkedIn profile">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={`mailto:${CONTACT.email}`} className="text-muted-foreground hover:text-primary transition-all hover:scale-110" aria-label="Email">
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 15, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <ArrowDown className="h-8 w-8 text-muted-foreground" strokeWidth={1.5} />
      </motion.div>

      {/* Full Screen Story Viewer overlay */}
      <ProjectStoryViewer
        projects={featuredProjects}
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />
    </section>
  );
}

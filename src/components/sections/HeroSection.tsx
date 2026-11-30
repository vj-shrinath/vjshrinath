"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import ProjectStoryViewer from '@/components/shared/ProjectStoryViewer';
import { CONTACT, WHATSAPP_MESSAGES, featuredProjects } from '@/data/portfolio';

export default function HeroSection() {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="pt-28 pb-20 md:pt-36 md:pb-24 bg-[#0b0d14] border-b border-white/[0.06]"
      aria-label="Introduction"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-mono text-[#7a8296] mb-5">
              Vijay Gopal Shrinath · Pune, India · Available for projects
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold font-headline leading-[1.08] tracking-[-0.025em] text-[#eef0f5] mb-6 max-w-2xl">
              Websites, SaaS products, and mobile apps built to ship.
            </h1>

            <p className="text-base md:text-lg text-[#a3a9b8] leading-relaxed max-w-xl mb-8">
              I work directly with businesses across Maharashtra, startups across India, and remote product teams worldwide using React, Next.js, Node.js, and Flutter.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <WhatsAppCTA
                text="Start a Project"
                message={WHATSAPP_MESSAGES.general}
                variant="primary"
                size="lg"
                id="hero-whatsapp-cta"
              />
              <Link
                href="#projects"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-medium rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.1] text-[#eef0f5] transition-colors duration-150 whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#7a8296] pt-6 border-t border-white/[0.06]">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#eef0f5] transition-colors"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#eef0f5] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:text-[#eef0f5] transition-colors"
              >
                {CONTACT.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Framed Portrait + Project Highlights Trigger */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-[#11141c] border border-white/[0.08] rounded-2xl p-4 flex flex-col justify-between">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[260px] rounded-xl overflow-hidden bg-[#0b0d14] border border-white/[0.06]">
                <Image
                  src="/profile-photo.jpeg"
                  alt="Vijay Gopal Shrinath — Freelance Web Developer in Pune, India"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#eef0f5] truncate">
                    Selected Work Highlights
                  </p>
                  <p className="text-xs font-mono text-[#7a8296] tabular-nums truncate">
                    {featuredProjects.length} shipped products · Web &amp; Mobile
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStoryOpen(true)}
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-white/[0.08] text-xs font-medium text-[#eef0f5] transition-colors duration-150 whitespace-nowrap shrink-0"
                  aria-label="Open interactive project highlights"
                >
                  <Play className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ProjectStoryViewer
        projects={featuredProjects}
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />
    </section>
  );
}

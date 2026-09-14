"use client";
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CONTACT } from '@/data/portfolio';

const WhatsAppSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

interface WhatsAppCTAProps {
  text?: string;
  message?: string;
  variant?: 'primary' | 'outline' | 'ghost' | 'floating';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
  id?: string;
}

export default function WhatsAppCTA({
  text = 'Start a Project',
  message,
  variant = 'primary',
  size = 'md',
  className,
  showIcon = true,
  id,
}: WhatsAppCTAProps) {
  const href = CONTACT.whatsappUrl(message || CONTACT.whatsappUrl());
  const whatsappLink = message
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent("Hi Vijay, I found your portfolio and I'm interested in discussing a web/app development project.")}`;

  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white shadow-[0_10px_40px_-10px_rgba(var(--primary),0.5)] hover:scale-105 active:scale-95',
    outline: 'border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60',
    ghost: 'text-primary hover:bg-primary/10',
    floating: 'bg-[#25D366] hover:bg-[#128C7E] text-white shadow-2xl hover:scale-110 active:scale-95 fixed bottom-6 right-6 z-50 rounded-full !p-4',
  };

  const sizes = {
    sm: 'h-10 px-5 text-sm rounded-full',
    md: 'h-12 px-6 text-base rounded-full',
    lg: 'h-14 px-8 text-lg rounded-full',
  };

  if (variant === 'floating') {
    return (
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseStyles, variants.floating, className)}
        aria-label="Chat on WhatsApp"
        id={id || 'whatsapp-floating-cta'}
      >
        <WhatsAppSvg className="w-6 h-6" />
      </a>
    );
  }

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      id={id || 'whatsapp-cta'}
    >
      {showIcon && <WhatsAppSvg className="w-5 h-5" />}
      {text}
    </a>
  );
}

export { WhatsAppSvg };

"use client";
import { cn } from '@/lib/utils';
import { CONTACT } from '@/data/portfolio';
import { useToast } from '@/hooks/use-toast';

const WhatsAppSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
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
  const { toast } = useToast();

  const whatsappLink = message
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
        "Hi Vijay, I found your portfolio and I'm interested in discussing a web/app development project."
      )}`;

  const handleWhatsAppTrigger = () => {
    toast({
      variant: 'success',
      title: 'Opening WhatsApp',
      description: 'Redirecting to WhatsApp to start your direct conversation.',
    });
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d14]';

  const variants = {
    primary:
      'bg-[#eef0f5] text-[#0b0d14] hover:bg-white border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
    outline:
      'bg-[#1a1e28] text-[#eef0f5] border border-white/[0.12] hover:bg-[#232836] hover:border-white/20',
    ghost: 'text-[#eef0f5] hover:bg-[#1a1e28]',
    floating:
      'fixed bottom-5 right-5 z-50 h-11 w-11 rounded-xl bg-[#11141c] text-[#eef0f5] border border-white/[0.14] hover:border-primary/60 hover:bg-[#1a1e28] shadow-[0_8px_24px_rgba(0,0,0,0.45)]',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm rounded-lg',
    md: 'h-11 px-5 text-sm rounded-lg',
    lg: 'h-12 px-6 text-base rounded-lg',
  };

  if (variant === 'floating') {
    return (
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsAppTrigger}
        className={cn(baseStyles, variants.floating, className)}
        aria-label="Chat on WhatsApp"
        id={id || 'whatsapp-floating-cta'}
      >
        <WhatsAppSvg className="w-5 h-5 text-[#4cc38a]" />
      </a>
    );
  }

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleWhatsAppTrigger}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      id={id || 'whatsapp-cta'}
    >
      {showIcon && <WhatsAppSvg className="w-4 h-4" />}
      <span>{text}</span>
    </a>
  );
}

export { WhatsAppSvg };

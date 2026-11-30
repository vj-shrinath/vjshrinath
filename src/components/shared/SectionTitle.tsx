import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({
  children,
  subtitle,
  align = 'left',
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'mb-12 space-y-3',
        align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl',
        className
      )}
      {...props}
    >
      <h2 className="text-3xl md:text-4xl font-semibold font-headline tracking-[-0.02em] text-[#eef0f5]">
        {children}
      </h2>
      {subtitle && (
        <p className="text-base text-[#a3a9b8] font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

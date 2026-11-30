import SectionTitle from '@/components/shared/SectionTitle';
import { Zap, Code, Search, Users, Shield, Globe } from 'lucide-react';

const reasons = [
  {
    icon: Code,
    title: 'Business-First Engineering',
    description: 'Every project starts with your business goals and user flows, not arbitrary features.',
  },
  {
    icon: Zap,
    title: 'Fast Core Web Vitals',
    description: 'Lightweight builds engineered to load quickly on mobile networks and rank cleanly.',
  },
  {
    icon: Search,
    title: 'Technical SEO Included',
    description: 'Semantic HTML, clean URLs, sitemaps, and Schema.org markup built in from day one.',
  },
  {
    icon: Users,
    title: 'Direct Engineer Contact',
    description: 'Work directly with the person writing the code. No account-manager handoffs.',
  },
  {
    icon: Shield,
    title: 'Maintainable TypeScript',
    description: 'Clean, structured codebases your internal team can extend without friction.',
  },
  {
    icon: Globe,
    title: 'Maharashtra, India & Global',
    description: 'Based in Pune, working locally across Maharashtra and remotely with global teams.',
  },
];

export default function WhyMeSection() {
  return (
    <section className="py-20 md:py-24 bg-[#0b0d14]" aria-label="Why work with me">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="What you can expect when we work together.">
          Why Work With Me
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center mb-4">
                  <Icon className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold font-headline text-[#eef0f5] mb-2">
                  {reason.title}
                </h3>
                <p className="text-[#a3a9b8] text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

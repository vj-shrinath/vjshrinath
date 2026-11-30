import SectionTitle from '@/components/shared/SectionTitle';
import { developmentProcess } from '@/data/portfolio';

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-24 bg-[#0b0d14]" aria-label="Development process">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="A structured, six-stage delivery workflow from discovery through launch.">
          Development Process
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developmentProcess.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="p-6 rounded-xl bg-[#11141c] border border-white/[0.08]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center">
                    <Icon className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-mono text-[#7a8296] tabular-nums">
                    Step {String(step.step).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-base font-semibold font-headline text-[#eef0f5] mb-2">
                  {step.title}
                </h3>
                <p className="text-[#a3a9b8] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

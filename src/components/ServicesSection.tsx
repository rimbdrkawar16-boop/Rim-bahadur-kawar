import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#F4F4F3] dark:bg-[#0C0C0C] border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              03 · Capabilities
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              My Services
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-md">
            Thoughtful, dependable drafting and engineering support tailored for firms, contractors, and academic collaborations.
          </p>
        </Reveal>

        {/* Editorial Hairline Service Ledger */}
        <div className="divide-y divide-black/12 dark:divide-white/12 border-b border-black/12 dark:border-white/12">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.index} delayMs={Math.min(idx * 50, 220)}>
              <div className="group py-9 md:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02] -mx-4 px-4">
                <div className="lg:col-span-1 font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] tabular-nums pt-2">
                  {service.index}.
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-serif text-[28px] sm:text-[32px] leading-[1.12] font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-[#737373] dark:text-[#949494]">
                    {service.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-[14.5px] leading-[1.7] text-[#404040] dark:text-[#B8B8B8]">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#666666] dark:text-[#969696]">
                    {service.deliverables.map((item, dIdx) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {dIdx < service.deliverables.length - 1 && (
                          <span aria-hidden="true" className="opacity-45">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:flex-col lg:items-end justify-between gap-3 pt-1">
                  <span className="font-mono text-[11.5px] text-[#737373] dark:text-[#8F8F8F] tabular-nums">
                    {service.turnaround}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

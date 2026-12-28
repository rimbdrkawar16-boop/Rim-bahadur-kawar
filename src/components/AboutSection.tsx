import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AMBITIONS, EDUCATION, PROFILE } from '../data/portfolioData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              01 · Biography
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              About Me
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-md">
            Precision engineering shaped by curiosity, discipline, and an enduring respect for structure and form.
          </p>
        </Reveal>

        {/* Main 2-column Asymmetric Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Studio Image Column */}
          <Reveal className="lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden bg-[#161616] border border-black/10 dark:border-white/10">
              <ArchitecturalImage
                src={PROFILE.studioImage}
                alt="Civil engineering drafting table with rolled blueprints, scale ruler, compass, and concrete beam study model"
                titleFallback="Drafting Desk Study"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[12px] text-[#737373] dark:text-[#8F8F8F]">
              <span>Studio Study · Drafting &amp; Materiality</span>
              <span className="font-mono tabular-nums">Fig. A-01</span>
            </div>

            {/* Quiet Fact Sheet */}
            <dl className="mt-10 pt-8 border-t border-black/10 dark:border-white/10 space-y-4 text-[14px]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Full Name</dt>
                <dd className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">{PROFILE.name}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Profession</dt>
                <dd className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">{PROFILE.role}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Date of Birth</dt>
                <dd className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5] tabular-nums">
                  {PROFILE.birthDate}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Hometown</dt>
                <dd className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5] text-right">
                  {PROFILE.location}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Phone</dt>
                <dd>
                  <a
                    href={`tel:+${PROFILE.whatsappNumber}`}
                    className="font-medium font-mono text-[13px] text-[#0A0A0A] dark:text-[#F5F5F5] tabular-nums underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
                  >
                    {PROFILE.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#737373] dark:text-[#8F8F8F]">Focus</dt>
                <dd className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5] text-right">
                  Structural Design &amp; ETABS
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Biography + Education + Ambitions */}
          <div className="lg:col-span-7 space-y-14">
            <Reveal className="space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#404040] dark:text-[#C4C4C4] max-w-[66ch]">
              <p className="font-serif text-2xl sm:text-[26px] leading-[1.4] text-[#0A0A0A] dark:text-[#F5F5F5]">
                I am {PROFILE.name}, a dedicated civil engineering student passionate about turning complex technical ideas into clear, durable structures.
              </p>
              <p>
                My academic journey centers on understanding how materials behave under load, how thoughtful drafting prevents costly errors on site, and how digital tools such as AutoCAD and ETABS elevate collaboration between engineers and architects.
              </p>
              <p>
                Beyond coursework, I spend time studying architectural monographs, refining orthographic drawing hierarchies, and building structured documentation systems. My goal is to contribute as a dependable structural and infrastructure engineer capable of pairing mathematical rigor with refined design clarity.
              </p>
            </Reveal>

            {/* Educational Background */}
            <Reveal>
              <h3 className="font-serif text-2xl font-medium text-[#0A0A0A] dark:text-[#F5F5F5] mb-6">
                Education &amp; Academic Track
              </h3>
              <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
                {EDUCATION.map((item) => (
                  <div
                    key={item.degree}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-4 font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] tabular-nums pt-0.5">
                      {item.period}
                    </div>
                    <div className="sm:col-span-8 space-y-1">
                      <h4 className="text-[15.5px] font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                        {item.degree}
                      </h4>
                      <p className="text-[13px] text-[#525252] dark:text-[#A3A3A3]">
                        {item.institution}
                      </p>
                      <p className="text-[14px] leading-[1.6] text-[#525252] dark:text-[#A3A3A3] pt-1">
                        {item.focus}
                      </p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
                        >
                          <span>{item.linkLabel || 'Visit Website'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Ambitions, Interests & Goals */}
            <Reveal>
              <h3 className="font-serif text-2xl font-medium text-[#0A0A0A] dark:text-[#F5F5F5] mb-6">
                Ambitions &amp; Direction
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {AMBITIONS.map((item) => (
                  <div key={item.index} className="space-y-2.5">
                    <span className="font-mono text-[11px] text-[#737373] dark:text-[#8F8F8F] tabular-nums">
                      {item.index}.
                    </span>
                    <h4 className="text-[15px] font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {item.title}
                    </h4>
                    <p className="text-[13.5px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

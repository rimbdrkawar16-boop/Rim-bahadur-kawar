import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Moon, Sun } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onToggleTheme,
  onDownloadCv,
}) => {
  const roles = PROFILE.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Respect reduced motion: stay on first role
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const currentRole = roles[roleIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && displayed === currentRole) {
      delay = 1900;
    } else if (isDeleting && displayed === '') {
      delay = 360;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayed === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && displayed === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      } else {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative pt-24 md:pt-28 pb-12 md:pb-16 arch-grid-bg border-b border-black/10 dark:border-white/10 overflow-hidden"
    >
      {/* Subtle monochrome vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/40 via-transparent to-[#FAFAFA] dark:from-[#080808]/40 dark:via-transparent dark:to-[#080808]" />

      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div>
              {/* Quiet metadata line + theme toggle (kept out of top bar contract) */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/10 dark:border-white/10">
                <div className="flex items-center gap-2.5 text-[12px] text-[#525252] dark:text-[#A3A3A3]">
                  <span className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {PROFILE.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.location}</span>
                </div>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-medium border border-black/15 dark:border-white/15 text-[#262626] dark:text-[#D4D4D4] hover:border-black/40 dark:hover:border-white/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              {/* Prominent Name + Main Headline */}
              <div className="mt-10 md:mt-14">
                <p className="font-serif italic text-xl sm:text-2xl text-[#525252] dark:text-[#B3B3B3] mb-3">
                  {PROFILE.name}
                </p>

                <h1 className="font-serif text-[clamp(2.85rem,5.8vw,5.25rem)] leading-[0.98] tracking-[-0.025em] font-medium text-[#0A0A0A] dark:text-[#F7F7F7] max-w-2xl">
                  {PROFILE.headline}
                </h1>

                {/* Animated Typing Role */}
                <div className="mt-6 flex items-center gap-3 min-h-[2rem]">
                  <span className="font-mono text-[13px] sm:text-[14px] tracking-[0.04em] text-[#262626] dark:text-[#E5E5E5]">
                    {displayed}
                    <span
                      aria-hidden="true"
                      className="typing-cursor inline-block w-[1.5px] h-[1.05em] ml-1 align-middle bg-current"
                    />
                  </span>
                </div>

                <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#525252] dark:text-[#A8A8A8] max-w-[54ch]">
                  {PROFILE.intro}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 md:mt-12 pt-8 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#skills"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] font-medium tracking-[0.03em] bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>Explore My Skills</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.7} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] font-medium tracking-[0.03em] border border-black/25 dark:border-white/25 text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
              </a>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[13px] font-medium text-[#525252] dark:text-[#B5B5B5] hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" strokeWidth={1.6} />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          {/* Right Large Editorial Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="group relative w-full h-[460px] sm:h-[540px] lg:h-full lg:min-h-[620px] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/12">
              <ArchitecturalImage
                src={PROFILE.heroPortrait}
                alt={`Black and white portrait of ${PROFILE.name}, ${PROFILE.role}`}
                titleFallback={PROFILE.name}
                priority
                objectPosition="object-[50%_15%]"
              />
              {/* Subtle measured scrim at bottom edge for clean caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between text-[#F5F5F5]">
                <div>
                  <p className="font-serif text-lg leading-tight">{PROFILE.name}</p>
                  <p className="text-[12px] text-white/75 mt-0.5">{PROFILE.role}</p>
                </div>
                <span className="font-mono text-[11px] text-white/70 tabular-nums">
                  Portfolio · 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Summary Row below Hero split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-black/10 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">{item.label}</p>
              <p className="text-[15px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="relative mt-14 md:mt-16 pt-5 border-t border-black/8 dark:border-white/8 overflow-hidden">
        <div className="marquee-track text-[12px] font-mono tracking-[0.14em] text-[#737373] dark:text-[#787878] select-none">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span>AutoCAD Drafting</span>
              <span aria-hidden="true">·</span>
              <span>ETABS Structural Analysis</span>
              <span aria-hidden="true">·</span>
              <span>Structural Design</span>
              <span aria-hidden="true">·</span>
              <span>Technical Drawing</span>
              <span aria-hidden="true">·</span>
              <span>Project Planning</span>
              <span aria-hidden="true">·</span>
              <span>Civil Engineering</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowDown, Download, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

/**
 * Dramatic high-contrast monochrome Hero matching the reference composition:
 * - Obsidian black fading smoothly into soft silver mist at bottom
 * - Large black-and-white portrait anchored on the left
 * - Monumental stacked editorial name overlapping subtly across portrait edge
 * - Tall pill-shaped outlined down-arrow scroll button on the right
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onToggleTheme,
  onDownloadCv,
}) => {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallaxY(Math.min(window.scrollY, 700));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#050505] text-[#F5F5F5] overflow-hidden"
    >
      {/* Dramatic obsidian-to-silver gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 24% 34%, rgba(255,255,255,0.11) 0%, rgba(10,10,10,0) 46%), linear-gradient(180deg, #050505 0%, #080808 42%, #1E1E1E 68%, #8F8F8F 86%, #DCDCDC 100%)',
        }}
      />

      {/* Subtle architectural line grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.038]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Main Hero Stage */}
      <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 lg:pb-10 flex items-center">
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 lg:gap-0">
          {/* Left Dramatic Monochrome Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start hero-enter">
            <div
              className="group relative w-[68%] max-w-[258px] sm:w-[58%] sm:max-w-[330px] md:max-w-[370px] lg:w-full lg:max-w-[460px] xl:max-w-[500px] aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-[#0E0E0E] ring-1 ring-white/12 shadow-[0_28px_80px_rgba(0,0,0,0.6)] will-change-transform"
              style={{
                transform: `translate3d(0, ${parallaxY * 0.075}px, 0)`,
              }}
            >
              <div className="w-full h-full hero-image-settle">
                <ArchitecturalImage
                  src={PROFILE.heroPortrait}
                  alt={`Black and white portrait of ${PROFILE.name}`}
                  titleFallback={PROFILE.name}
                  priority
                  objectPosition="object-[50%_15%]"
                  className="contrast-[1.16] brightness-[0.95]"
                />
              </div>
              {/* Soft directional vignettes blending portrait seamlessly into obsidian stage */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/68" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/22" />
            </div>
          </div>

          {/* Center Monumental Stacked Name overlapping portrait edge */}
          <div className="lg:col-span-5 relative z-10 lg:-ml-16 xl:-ml-24 text-center lg:text-left">
            {/* Refined Editorial Eyebrow */}
            <div className="hero-enter hero-enter-delay-1 flex items-center justify-center lg:justify-start gap-3 mb-3 sm:mb-4">
              <span
                aria-hidden="true"
                className="hidden lg:inline-block w-8 h-px bg-white/45 hero-line-draw"
              />
              <p className="font-mono text-[10.5px] sm:text-[11.5px] tracking-[0.22em] text-white/75 uppercase">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>

            {/* Monumental Stacked Serif Headline */}
            <h1 className="hero-enter hero-enter-delay-1 font-serif font-medium text-[#FFFFFF] text-[clamp(3.15rem,11.5vw,4.4rem)] sm:text-[clamp(4rem,8.4vw,5.4rem)] lg:text-[clamp(4.8rem,7.2vw,7.6rem)] leading-[0.86] tracking-[-0.03em] drop-shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
              <span className="block">Rim Bdr</span>
              <span className="block">Kawar</span>
            </h1>

            {/* Clear Two-Tier Supporting Hierarchy */}
            <div className="hero-enter hero-enter-delay-2 mt-4 sm:mt-6 max-w-md mx-auto lg:mx-0 space-y-1.5">
              <p className="font-serif italic text-[20px] sm:text-[22px] lg:text-[24px] leading-[1.2] text-white/95 tracking-[-0.01em]">
                {PROFILE.headline}
              </p>
              <p className="text-[12.5px] sm:text-[13.5px] lg:text-[14px] leading-[1.6] tracking-[0.02em] text-white/75">
                {PROFILE.subheadline}
              </p>
            </div>

            {/* Consistent Uniform-Height Primary Actions */}
            <div className="hero-enter hero-enter-delay-3 mt-6 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <a
                href="#work"
                className="group inline-flex items-center justify-center h-11 px-6 bg-[#FFFFFF] text-[#080808] text-[12px] font-semibold tracking-[0.06em] uppercase hover:bg-white/90 active:scale-[0.985] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-11 px-6 border border-white/45 text-[#FFFFFF] text-[12px] font-medium tracking-[0.06em] uppercase hover:bg-white/10 hover:border-white/75 active:scale-[0.985] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
              </a>
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 border border-white/25 text-white/85 text-[12px] font-medium tracking-[0.06em] uppercase hover:border-white/60 hover:text-white hover:bg-white/5 active:scale-[0.985] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>CV</span>
              </button>
            </div>
          </div>

          {/* Right Iconic Tall Pill Outlined Down-Arrow Scroll Button */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end hero-enter hero-enter-delay-3 pt-1 lg:pt-0">
            <a
              href="#about"
              aria-label="Scroll to About Me section"
              className="group inline-flex items-center justify-center w-[48px] h-[64px] sm:w-[60px] sm:h-[112px] lg:w-[82px] lg:h-[224px] rounded-full border-[1.25px] border-white/70 text-white hover:bg-white hover:text-[#080808] hover:border-white transition-all duration-300"
            >
              <ArrowDown
                className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 hero-arrow-float group-hover:animate-none transition-transform duration-300 group-hover:translate-y-2"
                strokeWidth={1.3}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Utility Bar resting cleanly over the silver mist */}
      <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-5 sm:pb-6 pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-[12px] text-[#0D0D0D]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 font-medium tracking-[0.04em]">
          <span>AutoCAD</span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span>ETABS</span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span>Structural Design</span>
          <span aria-hidden="true" className="opacity-45">·</span>
          <span>AI Learning</span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full bg-[#0A0A0A] text-[#FFFFFF] text-[11.5px] font-medium tracking-[0.02em] hover:opacity-85 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

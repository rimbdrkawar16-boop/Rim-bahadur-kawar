import React from 'react';
import {
  ArrowUp,
  Download,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  theme,
  onToggleTheme,
  onDownloadCv,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAFAFA] dark:bg-[#080808] text-[#0A0A0A] dark:text-[#F5F5F5]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-black/10 dark:border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="font-serif text-3xl font-medium tracking-tight inline-block"
            >
              {PROFILE.name}
            </a>
            <p className="text-[14px] leading-[1.7] text-[#525252] dark:text-[#A3A3A3] max-w-sm">
              Civil Engineering Student focused on AutoCAD drafting, ETABS structural analysis, and disciplined structural design documentation.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-medium border border-black/15 dark:border-white/15 hover:border-black/40 dark:hover:border-white/40 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-medium border border-black/15 dark:border-white/15 hover:border-black/40 dark:hover:border-white/40 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-4">
              Navigation
            </p>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-[14px] text-[#404040] dark:text-[#C4C4C4]"
            >
              {[
                { label: 'Home', href: '#home' },
                { label: 'Services', href: '#services' },
                { label: 'About', href: '#about' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Skills', href: '#skills' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.digitalSolutionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 pt-2 text-[13px] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors"
              >
                Learn AI · Digital Solution
              </a>
            </nav>
          </div>

          {/* Social & Top */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-4">
                Connect
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { label: 'Facebook', href: PROFILE.socials.facebook, Icon: Facebook },
                  { label: 'LinkedIn', href: PROFILE.socials.linkedin, Icon: Linkedin },
                  { label: 'Instagram', href: PROFILE.socials.instagram, Icon: Instagram },
                  { label: 'GitHub', href: PROFILE.socials.github, Icon: Github },
                  { label: 'Email', href: `mailto:${PROFILE.email}`, Icon: Mail },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    aria-label={label}
                    className="w-10 h-10 inline-flex items-center justify-center border border-black/15 dark:border-white/15 text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:hover:bg-[#F5F5F5] dark:hover:text-[#080808] transition-colors"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.6} />
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="self-start inline-flex items-center gap-2 text-[12px] font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#737373] dark:text-[#8F8F8F]">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.role} · {PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
};

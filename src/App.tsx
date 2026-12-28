import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { Toast } from './components/Toast';
import { useTheme } from './hooks/useTheme';
import { downloadCv } from './utils/cvGenerator';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [prefillSubject, setPrefillSubject] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleDownloadCv = useCallback(() => {
    downloadCv();
    showToast('CV downloaded (Rim_Bdr_Kawar_CV.html — open and print to save as PDF).');
  }, [showToast]);

  const handleInquiryJump = useCallback((subject: string) => {
    setPrefillSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#080808] dark:text-[#F5F5F5] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadCv={handleDownloadCv}
      />

      <main>
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadCv={handleDownloadCv}
        />
        <AboutSection />
        <SkillsSection />
        <ServicesSection onSelectService={handleInquiryJump} />
        <GallerySection />
        <ContactSection prefillSubject={prefillSubject} onNotify={showToast} />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadCv={handleDownloadCv}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

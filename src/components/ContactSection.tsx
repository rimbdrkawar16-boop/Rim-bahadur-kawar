import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  prefillSubject: string;
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefillSubject,
  onNotify,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setForm((prev) => ({
        ...prev,
        subject: prefillSubject,
        message:
          prev.message ||
          `Hello ${PROFILE.name}, I would like to discuss "${prefillSubject}".`,
      }));
      setSubmittedData(null);
    }
  }, [prefillSubject]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please write at least 12 characters describing your inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({ ...form });
    onNotify('Message prepared and validated. Choose Email or WhatsApp to send directly.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email address copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const buildWhatsappUrl = (data?: FormState) => {
    const text = data
      ? `Hello ${PROFILE.name},\n\nName: ${data.name}\nEmail: ${data.email}\nTopic: ${data.subject}\n\n${data.message}`
      : `Hello ${PROFILE.name}, I visited your portfolio and would like to connect.`;
    return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = (data?: FormState) => {
    const subject = data ? `${data.subject} — ${data.name}` : 'Portfolio Inquiry';
    const body = data
      ? `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      : `Hello ${PROFILE.name},\n\n`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#F4F4F3] dark:bg-[#0C0C0C] border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              05 · Inquiries &amp; Collaboration
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              Contact Me
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-md">
            {PROFILE.availability}. Reach out directly via email, WhatsApp, or the form below.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Direct Channels Column */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-8">
              <p className="font-serif text-2xl sm:text-[28px] leading-[1.35] text-[#0A0A0A] dark:text-[#F5F5F5]">
                Let us collaborate on drafting, structural modeling, or your next built project.
              </p>

              {/* Email & WhatsApp Direct Actions */}
              <div className="space-y-4">
                <div className="p-5 bg-[#FAFAFA] dark:bg-[#111111] border border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">Email</p>
                    <a
                      href={buildMailtoUrl()}
                      className="mt-1 block text-[14.5px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] truncate hover:underline underline-offset-4"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="w-9 h-9 inline-flex items-center justify-center border border-black/12 dark:border-white/12 text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <a
                      href={buildMailtoUrl()}
                      aria-label="Send an email"
                      className="w-9 h-9 inline-flex items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] hover:opacity-85 transition-opacity"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Direct Phone Call Card */}
                <a
                  href={`tel:+${PROFILE.whatsappNumber}`}
                  className="p-5 bg-[#FAFAFA] dark:bg-[#111111] border border-black/10 dark:border-white/10 flex items-center justify-between gap-4 hover:border-black/35 dark:hover:border-white/35 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">Phone</p>
                    <p className="mt-1 text-[14.5px] font-medium font-mono tabular-nums text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {PROFILE.whatsappDisplay}
                    </p>
                  </div>
                  <span className="w-9 h-9 inline-flex items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                </a>

                {/* WhatsApp Contact Button */}
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full p-5 bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] flex items-center justify-between gap-4 hover:opacity-90 transition-opacity"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="text-[14px] font-medium leading-tight">
                        Message on WhatsApp
                      </p>
                      <p className="text-[12px] opacity-70 mt-0.5 font-mono tabular-nums">
                        {PROFILE.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Facebook Direct Button */}
                <a
                  href={PROFILE.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full p-5 bg-[#FAFAFA] dark:bg-[#111111] border border-black/15 dark:border-white/15 text-[#0A0A0A] dark:text-[#F5F5F5] flex items-center justify-between gap-4 hover:border-black/45 dark:hover:border-white/45 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <Facebook className="w-5 h-5 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="text-[14px] font-medium leading-tight">
                        Connect on Facebook
                      </p>
                      <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F] mt-0.5">
                        {PROFILE.name}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* LinkedIn Direct Button */}
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full p-5 bg-[#FAFAFA] dark:bg-[#111111] border border-black/15 dark:border-white/15 text-[#0A0A0A] dark:text-[#F5F5F5] flex items-center justify-between gap-4 hover:border-black/45 dark:hover:border-white/45 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <Linkedin className="w-5 h-5 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="text-[14px] font-medium leading-tight">
                        Connect on LinkedIn
                      </p>
                      <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F] mt-0.5">
                        {PROFILE.name}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Social Media Directory */}
            <div className="pt-8 border-t border-black/10 dark:border-white/10">
              <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-4">
                Social Profiles
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-[14px]">
                {[
                  { label: 'Facebook', href: PROFILE.socials.facebook },
                  { label: 'LinkedIn', href: PROFILE.socials.linkedin },
                  { label: 'Instagram', href: PROFILE.socials.instagram },
                  { label: 'GitHub', href: PROFILE.socials.github },
                  { label: 'Behance', href: PROFILE.socials.behance },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 flex items-center justify-between border-b border-black/10 dark:border-white/10 text-[#0A0A0A] dark:text-[#F5F5F5] hover:opacity-65 transition-opacity"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form Column */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-[#FAFAFA] dark:bg-[#111111] border border-black/10 dark:border-white/10">
              {submittedData ? (
                <div className="py-8 space-y-6">
                  <div className="w-11 h-11 flex items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808]">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                      Thank you, {submittedData.name}.
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.68] text-[#525252] dark:text-[#A8A8A8]">
                      Your inquiry regarding <span className="text-[#0A0A0A] dark:text-[#F5F5F5] font-medium">{submittedData.subject}</span> is ready. Send it immediately using your preferred channel below:
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildWhatsappUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] text-[13px] font-medium hover:opacity-85 transition-opacity"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(submittedData)}
                      className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 dark:border-white/20 text-[#0A0A0A] dark:text-[#F5F5F5] text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
                      }}
                      className="inline-flex items-center gap-2 px-4 py-3 text-[13px] text-[#666666] dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-medium text-[#525252] dark:text-[#A8A8A8] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        className="w-full px-0 py-2.5 bg-transparent border-b border-black/20 dark:border-white/20 focus:border-[#0A0A0A] dark:focus:border-[#FFFFFF] text-[15px] text-[#0A0A0A] dark:text-[#F5F5F5] placeholder:text-[#8A8A8A] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-medium text-[#525252] dark:text-[#A8A8A8] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className="w-full px-0 py-2.5 bg-transparent border-b border-black/20 dark:border-white/20 focus:border-[#0A0A0A] dark:focus:border-[#FFFFFF] text-[15px] text-[#0A0A0A] dark:text-[#F5F5F5] placeholder:text-[#8A8A8A] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[12px] font-medium text-[#525252] dark:text-[#A8A8A8] mb-2"
                    >
                      Subject / Service
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      className="w-full px-0 py-2.5 bg-[#FAFAFA] dark:bg-[#111111] border-b border-black/20 dark:border-white/20 focus:border-[#0A0A0A] dark:focus:border-[#FFFFFF] text-[15px] text-[#0A0A0A] dark:text-[#F5F5F5] focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      {SERVICES.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      {prefillSubject &&
                        prefillSubject !== 'General Inquiry' &&
                        !SERVICES.some((s) => s.title === prefillSubject) && (
                          <option value={prefillSubject}>{prefillSubject}</option>
                        )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-medium text-[#525252] dark:text-[#A8A8A8] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your project scope, drawing requirements, or internship opportunity..."
                      className="w-full px-0 py-2.5 bg-transparent border-b border-black/20 dark:border-white/20 focus:border-[#0A0A0A] dark:focus:border-[#FFFFFF] text-[15px] text-[#0A0A0A] dark:text-[#F5F5F5] placeholder:text-[#8A8A8A] focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#991B1B] dark:text-[#FCA5A5]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] text-[13px] font-medium tracking-[0.03em] hover:opacity-85 transition-opacity cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>

                    <span className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">
                      Replies typically within 24 hours
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

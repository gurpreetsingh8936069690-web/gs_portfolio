import React, { useState } from 'react';
import {
  FiCopy,
  FiCheck,
  FiSend,
  FiMapPin,
  FiExternalLink,
} from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';
import { sendContactMessage } from '../utils/contactService';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [deliveryError, setDeliveryError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error('Failed copying email to clipboard:', e);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (deliveryError) setDeliveryError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSentSuccess(false);
    setDeliveryError('');

    const cleanName = (formData.name || '').trim();
    const cleanEmail = (formData.email || '').trim();
    const cleanSubject = (formData.subject || '').trim() || 'Portfolio Inquiry';
    const cleanMessage = (formData.message || '').trim();

    try {
      const res = await sendContactMessage({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
      });

      if (res?.delivered) {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSentSuccess(true);
        setTimeout(() => setSentSuccess(false), 4000);
      } else {
        setDeliveryError(
          res?.message ||
            `Could not send automatically. Please email ${PERSONAL_INFO.social.email} directly.`
        );
      }
    } catch (err) {
      setDeliveryError(
        err?.message ||
          `Unable to send message right now. Please email ${PERSONAL_INFO.social.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-10 bg-[#DCE8FF]/80 dark:bg-[#1A2B46]/80 border-b border-[#BFD5F8] dark:border-[#253D63]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Signature Decorative Section Badge Header */}
        <div
          data-sr="top"
          className="flex justify-center mb-6 lg:mb-8"
        >
          <div className="flex items-center">
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-r from-transparent to-pink-500/70"></span>
            <span className="bg-white dark:bg-[#151c38] text-ink dark:text-white px-5 py-2 text-xs sm:text-sm font-bold tracking-widest rounded-xl border border-pink-500/40 shadow-sm uppercase">
              CONTACT ME
            </span>
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-l from-transparent to-violet-500/70"></span>
          </div>
        </div>

        {/* Section Headline */}
        <div
          data-sr="top"
          data-sr-delay="100"
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
            Whether you have a web project inquiry, an internship opportunity, or want to talk engineering, I am always open to conversation.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Communication & Channels */}
          <div
            data-sr="left"
            data-sr-delay="150"
            className="lg:col-span-5 space-y-4"
          >
            
            {/* Direct Email Card with 1-Click Copy */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#202F48] border border-[#BFD5F8] dark:border-[#2B436D] shadow-sm hover:border-brand-400/50 transition-all duration-200 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                Direct Email
              </span>
              
              <div className="space-y-1">
                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="text-base sm:text-lg font-bold text-ink hover:text-brand-600 dark:hover:text-brand-400 transition-colors break-all block"
                >
                  {PERSONAL_INFO.social.email}
                </a>
                <p className="text-xs text-ink-muted">
                  Personal inbox for project inquiries and discussions.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#F5F8FF] dark:bg-[#17243A] hover:bg-brand-500/10 text-ink hover:text-brand-600 dark:hover:text-brand-400 border border-[#BFD5F8] dark:border-[#2B436D] hover:border-brand-500/30 transition-all duration-150 active:scale-95"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5 text-ink-muted" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-ink text-canvas-pure hover:bg-brand-600 hover:text-white transition-all duration-150 shadow-sm"
                >
                  <span>Open Mail App</span>
                  <FiExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Verified Profiles (GitHub & LinkedIn) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#202F48] border border-[#BFD5F8] dark:border-[#2B436D] shadow-sm hover:border-brand-400/50 transition-all duration-200 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                Verified Profiles
              </span>

              <div className="space-y-2">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] hover:bg-brand-500/10 border border-[#BFD5F8] dark:border-[#2B436D] hover:border-brand-500/30 transition-all duration-150 group"
                >
                  <div className="flex items-center gap-3">
                    <FaGithub className="w-4 h-4 text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                    <div>
                      <span className="text-xs font-semibold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors block">
                        GitHub Profile
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        github.com/gurpreetsingh8936069690-web
                      </span>
                    </div>
                  </div>
                  <FiExternalLink className="w-3.5 h-3.5 text-ink-subtle group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                </a>

                {PERSONAL_INFO.social.linkedin && (
                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] hover:bg-brand-500/10 border border-[#BFD5F8] dark:border-[#2B436D] hover:border-brand-500/30 transition-all duration-150 group"
                  >
                    <div className="flex items-center gap-3">
                      <FaLinkedin className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                      <div>
                        <span className="text-xs font-semibold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors block">
                          LinkedIn Profile
                        </span>
                        <span className="text-[11px] text-ink-muted">
                          linkedin.com/in/gurpreet-singh-11b693421
                        </span>
                      </div>
                    </div>
                    <FiExternalLink className="w-3.5 h-3.5 text-ink-subtle group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                  </a>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Working Contact Form */}
          <div
            data-sr="right"
            data-sr-delay="200"
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#202F48] border border-[#BFD5F8] dark:border-[#2B436D] shadow-sm">
              <div className="mb-5">
                <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                  Send a Direct Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Smith"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] border border-[#BFD5F8] dark:border-[#2B436D] text-ink text-xs sm:text-sm placeholder:text-ink-subtle focus:bg-white dark:focus:bg-[#17243A] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] border border-[#BFD5F8] dark:border-[#2B436D] text-ink text-xs sm:text-sm placeholder:text-ink-subtle focus:bg-white dark:focus:bg-[#17243A] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Internship / Discussion"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] border border-[#BFD5F8] dark:border-[#2B436D] text-ink text-xs sm:text-sm placeholder:text-ink-subtle focus:bg-white dark:focus:bg-[#17243A] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share project details, requirements, or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F8FF] dark:bg-[#17243A] border border-[#BFD5F8] dark:border-[#2B436D] text-ink text-xs sm:text-sm placeholder:text-ink-subtle focus:bg-white dark:focus:bg-[#17243A] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all resize-y"
                  />
                </div>

                <div className="pt-1 space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : sentSuccess ? (
                      <>
                        <FiCheck className="w-4 h-4 text-emerald-300" />
                        <span>Message Sent Directly to Inbox!</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FiSend className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {deliveryError && (
                    <p
                      role="alert"
                      className="text-xs text-rose-600 dark:text-rose-400 text-center leading-relaxed"
                    >
                      {deliveryError}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

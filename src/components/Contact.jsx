import React, { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  Download,
  AlertCircle,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../config/portfolioData';
import { sendContactMessage, exportInquiriesAsCSV, getStoredInquiries } from '../utils/contactService';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryCount, setInquiryCount] = useState(() => getStoredInquiries().length);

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
    if (status.type) setStatus({ type: null, message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await sendContactMessage(formData);
      setStatus({
        type: 'success',
        message: res.message || 'Your message has been received! Thank you for reaching out.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setInquiryCount(getStoredInquiries().length);
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to send message. Please email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-36 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Let's discuss development or collaboration.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            Whether you have a web project inquiry, an internship opportunity, or want to talk engineering,
            I am always open to conversation.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Communication & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card with 1-Click Copy */}
            <div className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                Direct Email
              </span>
              
              <div className="space-y-1">
                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="text-base sm:text-lg font-bold text-ink hover:text-brand-600 transition-colors break-all"
                >
                  {PERSONAL_INFO.social.email}
                </a>
                <p className="text-xs text-ink-muted">
                  Direct email delivered to my personal inbox.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-canvas-subtle hover:bg-brand-50 text-ink hover:text-brand-700 border border-canvas-border hover:border-brand-200 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-ink-muted" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-ink text-white hover:bg-brand-600 transition-colors"
                >
                  <span>Open Mail App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Profiles & Location */}
            <div className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                Verified Channels
              </span>

              <div className="space-y-3">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-canvas-subtle hover:bg-brand-50 border border-canvas-border hover:border-brand-200 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-ink group-hover:text-brand-600 transition-colors" />
                    <div>
                      <span className="text-sm font-semibold text-ink group-hover:text-brand-600 transition-colors block">
                        GitHub Profile
                      </span>
                      <span className="text-xs text-ink-muted">
                        github.com/gurpreetsingh8936069690-web
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-ink-subtle group-hover:text-brand-600 transition-colors" />
                </a>

                {/* LinkedIn is rendered ONLY if the user provides a non-empty URL */}
                {PERSONAL_INFO.social.linkedin && PERSONAL_INFO.social.linkedin.trim() !== '' && (
                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-canvas-subtle hover:bg-brand-50 border border-canvas-border hover:border-brand-200 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="w-5 h-5 text-brand-600" />
                      <div>
                        <span className="text-sm font-semibold text-ink group-hover:text-brand-600 transition-colors block">
                          LinkedIn Profile
                        </span>
                        <span className="text-xs text-ink-muted">
                          Connect professionally
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-ink-subtle group-hover:text-brand-600 transition-colors" />
                  </a>
                )}
              </div>

              <div className="pt-3 border-t border-canvas-border space-y-2 text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-ink-subtle shrink-0" />
                  <span>Sandip University, Nashik, Maharashtra, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-ink-subtle shrink-0" />
                  <span>Typically responds within 24–48 hours</span>
                </div>
              </div>
            </div>

            {/* Local Lead Backup Utility */}
            {inquiryCount > 0 && (
              <div className="p-4 rounded-xl bg-canvas-subtle border border-canvas-border flex items-center justify-between">
                <span className="text-xs text-ink-muted">
                  {inquiryCount} local inquiry saved
                </span>
                <button
                  type="button"
                  onClick={exportInquiriesAsCSV}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Genuinely Working Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-canvas-pure border border-canvas-border shadow-card">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  This form uses a live delivery mechanism directly to Gurpreet's inbox with automatic local backup.
                </p>
              </div>

              {/* Status Alert Banner */}
              {status.type && (
                <div
                  className={`p-4 rounded-xl mb-6 text-sm flex items-start gap-3 ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">
                      {status.type === 'success' ? 'Message Sent' : 'Notice'}
                    </span>
                    <span>{status.message}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-canvas-subtle border border-canvas-border text-ink text-sm placeholder:text-ink-subtle focus:bg-canvas-pure focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-canvas-subtle border border-canvas-border text-ink text-sm placeholder:text-ink-subtle focus:bg-canvas-pure focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Internship / Hello"
                    className="w-full px-4 py-3 rounded-xl bg-canvas-subtle border border-canvas-border text-ink text-sm placeholder:text-ink-subtle focus:bg-canvas-pure focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share project details, requirements, or question..."
                    className="w-full px-4 py-3 rounded-xl bg-canvas-subtle border border-canvas-border text-ink text-sm placeholder:text-ink-subtle focus:bg-canvas-pure focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all resize-y"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ink text-white font-semibold text-sm hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-card hover:shadow-lifted"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/profile';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  'bot-field': '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function Contact({ onOpenResume }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'unavailable' | 'error'
  const [feedback, setFeedback] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore if clipboard unavailable
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'unavailable' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Krisha,\n\n${formData.message || ''}\n\nBest regards,\n${formData.name || ''}${
        formData.email ? `\n(${formData.email})` : ''
      }`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Honeypot check
    if (formData['bot-field']) {
      return;
    }

    setStatus('submitting');
    setFeedback('');

    // Check if running on local dev/preview where Netlify Forms cannot actually process submissions.
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '');

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    try {
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Submission rejected by form endpoint.');
        }

        setStatus('success');
        setFeedback('Thank you! Your message has been submitted successfully.');
        setFormData(initialForm);
        return;
      }

      if (isLocalHost) {
        // Honest behavior: never fake success in local development when no backend is active.
        setStatus('unavailable');
        setFeedback(
          'Live form submission requires setting VITE_FORMSPREE_ENDPOINT (recommended for Vercel) or deploying with Netlify Forms. Your message was not sent yet—please use the direct email option below.'
        );
        return;
      }

      const isVercelHost =
        typeof window !== 'undefined' && window.location.hostname.endsWith('.vercel.app');

      if (isVercelHost) {
        setStatus('unavailable');
        setFeedback(
          'To enable live form submissions on Vercel, add VITE_FORMSPREE_ENDPOINT in your Vercel Project Environment Variables and redeploy. Your message was not sent yet—please use the direct email option below.'
        );
        return;
      }

      // Production Netlify Forms submission
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          'bot-field': formData['bot-field'],
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || res.status >= 400 || (res.redirected && contentType.includes('text/html') === false)) {
        throw new Error('Form endpoint did not accept submission.');
      }

      setStatus('success');
      setFeedback('Thank you! Your message has been sent via Netlify Forms.');
      setFormData(initialForm);
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to submit the form right now because no active form handler responded. Please email Krisha directly using the button below.'
      );
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:+91${profile.phone}`,
      icon: Phone,
    },
    {
      label: 'Location',
      value: profile.location,
      href: null,
      icon: MapPin,
    },
  ];

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="I'm always interested in connecting with professionals, exploring opportunities, and discussing technology and data analytics."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedId === item.label;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4.5 transition-all hover:border-[#6366F1]/35 hover:shadow-xs dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#6366F1]/40"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B] dark:text-[#94A3B8]">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block break-all font-medium text-[#111827] transition-colors hover:text-[#4F46E5] dark:text-[#F8FAFC] dark:hover:text-[#A5B4FC]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 break-all font-medium text-[#111827] dark:text-[#F8FAFC]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {item.href && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.label, item.value)}
                        aria-label={`Copy ${item.label.toLowerCase()}`}
                        title={isCopied ? 'Copied!' : `Copy ${item.label.toLowerCase()}`}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Profiles & Resume card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                Profiles &amp; Resume
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#E2E8F0] dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#E2E8F0] dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
              <button
                type="button"
                onClick={onOpenResume}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101828] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111827]"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out: <input name="bot-field" value={formData['bot-field']} onChange={handleChange} />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#111827] placeholder-[#94A3B8] transition-colors focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:bg-[#0B1120] ${
                      errors.name
                        ? 'border-rose-400 dark:border-rose-500'
                        : 'border-slate-200 dark:border-slate-700/80'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#111827] placeholder-[#94A3B8] transition-colors focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:bg-[#0B1120] ${
                      errors.email
                        ? 'border-rose-400 dark:border-rose-500'
                        : 'border-slate-200 dark:border-slate-700/80'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or question"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#111827] placeholder-[#94A3B8] transition-colors focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:bg-[#0B1120] ${
                    errors.subject
                      ? 'border-rose-400 dark:border-rose-500'
                      : 'border-slate-200 dark:border-slate-700/80'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#111827] placeholder-[#94A3B8] transition-colors focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:bg-[#0B1120] ${
                    errors.message
                      ? 'border-rose-400 dark:border-rose-500'
                      : 'border-slate-200 dark:border-slate-700/80'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest feedback banners */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {(status === 'unavailable' || status === 'error') && (
                <div
                  role="alert"
                  className="mt-5 space-y-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Email App
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Supports Formspree via <code className="font-mono">VITE_FORMSPREE_ENDPOINT</code> (Vercel) or Netlify Forms.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#101828] to-[#1E293B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:from-[#6366F1] dark:to-[#3B82F6]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

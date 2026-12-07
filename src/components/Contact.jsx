import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SocialIcon } from './SocialIcon';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const { contact, personal } = portfolioData;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', text: 'Please fix the highlighted fields before sending.' });
      return;
    }

    const { serviceId, templateId, publicKey } = contact.emailJs || {};
    const hasEmailJs = Boolean(serviceId && templateId && publicKey);

    if (hasEmailJs) {
      setStatus({ type: 'submitting', text: 'Sending your message...' });
      try {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: form.name,
              from_email: form.email,
              subject: form.subject,
              message: form.message,
              to_name: personal.fullName,
            },
          }),
        });

        if (!res.ok) throw new Error('EmailJS request failed');
        setForm(initialForm);
        setErrors({});
        setStatus({
          type: 'success',
          text: 'Thanks for reaching out! Your message has been sent directly.',
        });
        return;
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not send via EmailJS right now. Opening your email app instead...',
        });
      }
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Hi ${personal.name},\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n(${form.email.trim()})`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus({
      type: 'success',
      text: 'Your default email client has been opened with your message pre-filled!',
    });
    setForm(initialForm);
    setErrors({});
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Let's build something together."
          subtitle="Have an internship, software opportunity, or project idea in mind? Reach out directly via email or the form below."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
              <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                Contact Details
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                {contact.responseNote}
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-zinc-400">Email</p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {contact.phone && (
                  <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">Phone</p>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200/70 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Location</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                      {contact.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Connect With Me / Social Profiles */}
              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-zinc-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Connect With Me
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {contact.socials.map((social) => {
                    const isWhatsApp = social.name.toLowerCase().includes('whatsapp');
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={social.tooltip || social.name}
                        aria-label={social.tooltip || social.name}
                        className={`group relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 ${
                          isWhatsApp
                            ? 'hover:border-emerald-400 hover:bg-emerald-50/70 hover:text-emerald-700 dark:hover:border-emerald-500/60 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300'
                            : 'hover:border-indigo-300 hover:text-indigo-600 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400'
                        }`}
                      >
                        <SocialIcon name={social.name} className="h-4 w-4" />
                        <span>{social.name}</span>
                        {social.tooltip && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:-top-10 group-hover:opacity-100 dark:bg-zinc-800"
                          >
                            {social.tooltip}
                          </span>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Recruiter Name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-rose-500'
                        : 'border-slate-300 dark:border-zinc-700'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="recruiter@company.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-rose-500'
                        : 'border-slate-300 dark:border-zinc-700'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Software Developer Internship Opportunity"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? 'border-rose-500'
                      : 'border-slate-300 dark:border-zinc-700'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role, team, or project..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`${inputBaseClass} resize-y ${
                    errors.message
                      ? 'border-rose-500'
                      : 'border-slate-300 dark:border-zinc-700'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
                    status.type === 'error'
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
                      : status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Validated client-side. Ready for mailto or EmailJS.
                </p>
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

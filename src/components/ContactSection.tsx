import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SectionHeader, fadeUpVariants, springTransition } from './SectionHeader';
import { SocialLinks } from './SocialLinks';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Liquid Glass Contact section with custom themed validation and Web3Forms/mailto support. */
export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorDetail, setErrorDetail] = useState<string>('');
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please enter a short message.';
    } else if (message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});

    if (!accessKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3500);
      return;
    }

    setStatus('sending');

    try {
      const formData = new FormData();
      formData.append('access_key', accessKey);
      formData.append('name', name.trim());
      formData.append('email', email.trim());
      formData.append('message', message.trim());
      formData.append('subject', `Portfolio message from ${name.trim()}`);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
        setErrorDetail(`Server responded (${res.status}).`);
        setStatus('error');
        return;
      }
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        setErrorDetail('');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setErrorDetail(data.message || 'Submission rejected.');
        setStatus('error');
      }
    } catch {
      setErrorDetail(navigator.onLine ? 'Network error.' : 'You appear to be offline.');
      setStatus('error');
    }
  };

  const getInputClass = (hasError: boolean) =>
    `w-full rounded-2xl border px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 dark:placeholder:text-white/50 ${
      hasError
        ? 'border-rose-500/60 bg-rose-500/[0.05] text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 dark:border-rose-400/50 dark:bg-rose-500/[0.06] dark:text-white dark:focus:border-rose-400 dark:focus:ring-rose-400/20'
        : 'border-slate-900/10 bg-white/60 text-slate-900 focus:border-sky-500/60 focus:bg-white focus:ring-2 focus:ring-sky-500/15 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400/60 dark:focus:bg-white/[0.07] dark:focus:ring-sky-400/15'
    }`;

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeader icon={Mail} title="Contact" />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Info Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUpVariants}
          className="liquid-glass flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:col-span-5"
        >
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold tracking-normal text-slate-900 dark:text-white">
                Let&apos;s connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-white/65">
                I&apos;m always open to discussing distributed systems, backend architecture, full-stack engineering, or new collaborations.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-700 dark:text-white/80">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate rounded-md transition hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:hover:text-sky-300 dark:focus-visible:ring-sky-300/85"
                >
                  {profile.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-slate-700 dark:text-white/80">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-900/10 pt-5 dark:border-white/10">
            <SocialLinks variant="hero" />
          </div>
        </motion.div>

        {/* Right Form Card */}
        <motion.form
          noValidate
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={1}
          variants={fadeUpVariants}
          className="liquid-glass space-y-4 rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-white/75"
              >
                Your Name
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Alex Rivera"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={getInputClass(Boolean(errors.name))}
              />
              <FieldError id="contact-name-error" message={errors.name} />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-white/75"
              >
                Your Email
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="alex@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={getInputClass(Boolean(errors.email))}
              />
              <FieldError id="contact-email-error" message={errors.email} />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-white/75"
            >
              Message
            </label>
            <textarea
              ref={messageRef}
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                if (status === 'error') setStatus('idle');
              }}
              placeholder="Role, project scope, or timeline..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${getInputClass(Boolean(errors.message))} resize-none`}
            />
            <FieldError id="contact-message-error" message={errors.message} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={springTransition}
              className="liquid-glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full border-sky-500/40 px-6 py-2.5 text-sm font-medium text-slate-900 shadow-[0_0_20px_rgba(14,165,233,0.18)] transition hover:border-sky-500/70 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 disabled:opacity-60 dark:border-sky-300/35 dark:text-white dark:shadow-[0_0_20px_rgba(56,189,248,0.2)] dark:hover:border-sky-300/70 dark:hover:bg-white/20 dark:focus-visible:ring-sky-300/85"
            >
              <Send className="h-4 w-4 text-sky-600 dark:text-sky-300" />
              <span>
                {status === 'sending'
                  ? 'Sending...'
                  : accessKey
                    ? 'Send Message'
                    : 'Open Email App'}
              </span>
            </motion.button>

            <div role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.span
                    key="sent"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full border-emerald-500/35 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                    {accessKey ? 'Message sent successfully!' : 'Draft prepared for your email app.'}
                  </motion.span>
                )}
                {status === 'error' && (
                  <motion.span
                    key="error"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="liquid-glass-pill inline-flex flex-wrap items-center gap-1.5 rounded-full border-rose-500/35 px-3.5 py-1.5 text-xs font-medium text-rose-700 dark:border-rose-400/30 dark:text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {errorDetail || 'Unable to send.'}{' '}
                      <a
                        href={`mailto:${profile.email}`}
                        className="underline underline-offset-2 hover:text-rose-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:hover:text-white"
                      >
                        Email me directly
                      </a>
                      .
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

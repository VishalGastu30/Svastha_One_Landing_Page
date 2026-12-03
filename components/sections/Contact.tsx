'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { track } from '@vercel/analytics';
import { Mail, MessageCircle, Clock } from 'lucide-react';
import { z } from 'zod';
import { contactPayloadSchema } from '@/lib/validators';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeuButton } from '@/components/ui/NeuButton';
import { Reveal } from '@/components/ui/Reveal';
import { Success } from '@/components/cart/Success';

const contactFormSchema = contactPayloadSchema
  .omit({
    consent: true,
    hp: true,
    startedAt: true,
  })
  .extend({
    consent: z.boolean().refine((v) => v === true, {
      message: 'Please agree so we can reply to your message.',
    }),
  });

type ContactFormValues = z.input<typeof contactFormSchema>;

// TODO(founders): Set NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_WHATSAPP_NUMBER, and NEXT_PUBLIC_HOURS in Vercel env vars.
const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@svasthaone.in';
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
const SUPPORT_HOURS =
  process.env.NEXT_PUBLIC_HOURS || 'Monday to Saturday, 9:30 AM – 6:30 PM IST';

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [reference, setReference] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [startedAt] = useState(() => Date.now());

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          consent: data.consent,
          hp: '',
          startedAt,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Could not send your message. Please try again.');
      }

      setSubmittedEmail(data.email);
      setReference(json.reference || 'SVO-C-XXXX');
      setSubmitStatus('success');
      track('contact_submitted');
      reset();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
      setSubmitStatus('idle');
    }
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Svastha One team, I have a question about my dental clinic.'
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)] py-16 sm:py-24 lg:py-28"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="eyebrow">
            Talk to us
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink)] sm:text-4xl lg:text-[42px]"
          >
            Questions before you pick a plan?
          </h2>
          <p className="mt-3 text-base text-[var(--ink-2)] sm:text-lg">
            Write to us and a founder will reply. No sales scripts, no pressure.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8">
            {submitStatus === 'success' ? (
              <Success
                mode="contact"
                email={submittedEmail}
                reference={reference}
                onClose={() => setSubmitStatus('idle')}
              />
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby="contact-heading" className="space-y-4">
                <input
                  type="text"
                  name="__hp_contact"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  className="pointer-events-none absolute left-[-9999px] opacity-0"
                />

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-[6px] border border-[var(--error)]/30 bg-[var(--error-soft)] px-4 py-3 text-sm font-medium text-[var(--error)]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <ContactField
                    label="Your name"
                    id="contact-name"
                    required
                    error={errors.name?.message}
                  >
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={contactInputCls(!!errors.name)}
                      {...register('name')}
                    />
                  </ContactField>

                  <ContactField
                    label="Clinic name"
                    id="contact-clinic"
                    required
                    error={errors.clinic?.message}
                  >
                    <input
                      id="contact-clinic"
                      type="text"
                      autoComplete="organization"
                      aria-required="true"
                      aria-invalid={!!errors.clinic}
                      aria-describedby={errors.clinic ? 'contact-clinic-error' : undefined}
                      className={contactInputCls(!!errors.clinic)}
                      {...register('clinic')}
                    />
                  </ContactField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ContactField
                    label="Phone"
                    id="contact-phone"
                    required
                    error={errors.phone?.message}
                  >
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={contactInputCls(!!errors.phone)}
                      {...register('phone')}
                    />
                  </ContactField>

                  <ContactField
                    label="Email"
                    id="contact-email"
                    required
                    error={errors.email?.message}
                  >
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={contactInputCls(!!errors.email)}
                      {...register('email')}
                    />
                  </ContactField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ContactField
                    label="City"
                    id="contact-city"
                    required
                    error={errors.city?.message}
                  >
                    <input
                      id="contact-city"
                      type="text"
                      autoComplete="address-level2"
                      aria-required="true"
                      aria-invalid={!!errors.city}
                      aria-describedby={errors.city ? 'contact-city-error' : undefined}
                      className={contactInputCls(!!errors.city)}
                      {...register('city')}
                    />
                  </ContactField>

                  <ContactField
                    label="Number of branches (optional)"
                    id="contact-branches"
                    error={errors.branches?.message}
                  >
                    <input
                      id="contact-branches"
                      type="text"
                      placeholder="e.g. 1 or 3"
                      aria-invalid={!!errors.branches}
                      aria-describedby={errors.branches ? 'contact-branches-error' : undefined}
                      className={contactInputCls(!!errors.branches)}
                      {...register('branches')}
                    />
                  </ContactField>
                </div>

                <ContactField
                  label="How can we help?"
                  id="contact-message"
                  required
                  error={errors.message?.message}
                >
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={1000}
                    placeholder="Ask about migrating old records, multi-branch setups, or booking a short demo."
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${contactInputCls(!!errors.message)} resize-y`}
                    {...register('message')}
                  />
                </ContactField>

                <div>
                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      aria-required="true"
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                      className="mt-1 h-4 w-4 cursor-pointer accent-[var(--primary)]"
                      {...register('consent')}
                    />
                    <label
                      htmlFor="contact-consent"
                      className="cursor-pointer text-xs leading-relaxed text-[var(--ink-2)]"
                    >
                      I agree that Svastha One may reply to this message and store these details.{' '}
                      <a
                        href="/privacy"
                        className="underline underline-offset-4 hover:text-[var(--primary)]"
                      >
                        See Privacy.
                      </a>
                    </label>
                  </div>
                  {errors.consent?.message && (
                    <p
                      id="contact-consent-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--error)]"
                    >
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                <NeuButton
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={submitStatus === 'loading'}
                >
                  {submitStatus === 'loading' ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                        aria-hidden="true"
                      />
                      <span>Sending…</span>
                    </>
                  ) : (
                    'Send message'
                  )}
                </NeuButton>
              </form>
            )}
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="space-y-6 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-[var(--ink)]">
                Direct ways to reach us
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-2)]">
                Prefer a quick chat before filling out a form? Reach out directly.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[var(--ink)]">Email</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[var(--ink-2)] underline-offset-4 hover:text-[var(--primary)] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[var(--ink)]">WhatsApp</p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-2)] underline-offset-4 hover:text-[var(--primary)] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[var(--ink)]">Hours</p>
                  <p className="text-[var(--ink-2)]">{SUPPORT_HOURS}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--ink-2)]">
              <strong className="text-[var(--ink)]">Built in India for dental clinics.</strong>{' '}
              Every clinic starts with a 14-day free trial using sample data so your team can
              test the workflow before moving real records.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactField({
  label,
  id,
  required,
  error,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[var(--ink)]">
        {label}
        {required && (
          <span className="ml-1 text-[var(--error)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-[var(--error)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function contactInputCls(hasError: boolean) {
  return `w-full min-h-[46px] rounded-[4px] border bg-[var(--bg)]/50 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-[var(--primary)] focus-visible:outline-offset-1 font-[inherit] transition-colors ${
    hasError
      ? 'border-[var(--error)] bg-[var(--error-soft)]/50'
      : 'border-[var(--line-strong)]/60 hover:border-[var(--line-strong)]'
  }`;
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { track } from '@vercel/analytics';
import { z } from 'zod';
import type { CartInput, CartResult } from '@/lib/pricing';
import { checkoutContactSchema } from '@/lib/validators';
import { formatINR } from '@/lib/format';
import { NeuButton } from '@/components/ui/NeuButton';
import { Success } from '@/components/cart/Success';

const checkoutFormSchema = checkoutContactSchema.extend({
  consent: z.boolean().refine((v) => v === true, {
    message: 'Please agree so we can contact you about this request.',
  }),
});

type ContactForm = z.input<typeof checkoutFormSchema>;

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartInput;
  result: CartResult;
  foundingAvailable: boolean;
}

export function CheckoutModal({
  isOpen,
  onClose,
  cart,
  result,
  foundingAvailable,
}: CheckoutModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [reference, setReference] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [startedAt] = useState(() => Date.now());

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(checkoutFormSchema),
  });

  // Open / close native dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      setSubmitStatus('idle');
      setErrorMsg('');
      reset();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, reset]);

  // Light-dismiss fallback for browsers without closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const handleClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!inside) onClose();
    };
    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, [onClose]);

  const onSubmit = async (data: ContactForm) => {
    setSubmitStatus('loading');
    setErrorMsg('');

    try {
      const { consent, ...contactData } = data;
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cart,
          contact: contactData,
          consent,
          hp: '',
          startedAt,
        }),
      });

      const json = await res.json();

      if (res.status === 409) {
        setErrorMsg(
          json.message ||
            'The founding spots filled up just now. Your cart has been updated to the regular price.'
        );
        setSubmitStatus('idle');
        return;
      }

      if (!res.ok) {
        throw new Error(json.message || 'Something went wrong. Please try again.');
      }

      setReference(json.reference || 'SVO-XXXX');
      setSubmitStatus('success');
      track('checkout_submitted');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
      setSubmitStatus('idle');
    }
  };

  const lineCount = result.recurringLines.length;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="checkout-dialog-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(96vw,560px)] rounded-[10px]"
    >
      <div className="max-h-[90dvh] overflow-y-auto rounded-[10px] border border-[var(--line-strong)] bg-[var(--surface)] p-6 shadow-2xl sm:p-7">
        {submitStatus === 'success' ? (
          <Success
            mode="checkout"
            email={getValues('email')}
            reference={reference}
            onClose={onClose}
          />
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1
                  id="checkout-dialog-title"
                  className="text-xl font-semibold text-[var(--ink)] sm:text-2xl"
                >
                  Request this plan
                </h1>
                <p className="mt-1 text-sm text-[var(--ink-2)]">
                  We&apos;ll email you a copy and confirm within one working day.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close checkout"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Plan recap */}
            <div className="mt-5 rounded-[8px] border border-[var(--line)] bg-[var(--bg)] p-4 text-sm">
              <p className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                Your plan ({lineCount} branch{lineCount !== 1 ? 'es' : ''} · {cart.cycle})
              </p>
              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="text-[var(--ink-2)]">Total (incl. GST)</span>
                <span className="tabular-nums text-lg font-bold text-[var(--ink)]">
                  {formatINR(result.firstInvoiceTotal)}
                </span>
              </div>
              {result.offerApplied && (
                <p className="mt-1 text-xs font-semibold text-[var(--offer)]">
                  Founding offer applied — save {formatINR(result.offerSavings)}
                </p>
              )}
              <p className="mt-2 text-xs text-[var(--muted)]">
                This is a summary of your request, not an invoice. Final prices are confirmed when we reply.
              </p>
            </div>

            {/* Error banner */}
            {errorMsg && (
              <div
                role="alert"
                className="mt-4 rounded-[6px] border border-[var(--error)]/30 bg-[var(--error-soft)] px-4 py-3 text-sm font-medium text-[var(--error)]"
              >
                {errorMsg}
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-labelledby="checkout-dialog-title"
              className="mt-5 space-y-4"
            >
              {/* Honeypot — hidden from humans, plain uncontrolled input */}
              <input
                type="text"
                name="__hp"
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
                className="absolute left-[-9999px] opacity-0 pointer-events-none"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Your name"
                  id="checkout-name"
                  required
                  error={errors.name?.message}
                >
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    aria-required="true"
                    aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                    aria-invalid={!!errors.name}
                    className={inputCls(!!errors.name)}
                    {...register('name')}
                  />
                </Field>

                <Field
                  label="Clinic name"
                  id="checkout-clinic"
                  required
                  error={errors.clinic?.message}
                >
                  <input
                    id="checkout-clinic"
                    type="text"
                    autoComplete="organization"
                    aria-required="true"
                    aria-describedby={errors.clinic ? 'checkout-clinic-error' : undefined}
                    aria-invalid={!!errors.clinic}
                    className={inputCls(!!errors.clinic)}
                    {...register('clinic')}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Phone"
                  id="checkout-phone"
                  required
                  error={errors.phone?.message}
                >
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    aria-required="true"
                    aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                    aria-invalid={!!errors.phone}
                    className={inputCls(!!errors.phone)}
                    {...register('phone')}
                  />
                </Field>

                <Field
                  label="Email"
                  id="checkout-email"
                  required
                  error={errors.email?.message}
                >
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    aria-required="true"
                    aria-describedby={errors.email ? 'checkout-email-error' : undefined}
                    aria-invalid={!!errors.email}
                    className={inputCls(!!errors.email)}
                    {...register('email')}
                  />
                </Field>
              </div>

              <Field label="City" id="checkout-city" required error={errors.city?.message}>
                <input
                  id="checkout-city"
                  type="text"
                  autoComplete="address-level2"
                  aria-required="true"
                  aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                  aria-invalid={!!errors.city}
                  className={inputCls(!!errors.city)}
                  {...register('city')}
                />
              </Field>

              <Field
                label="Anything else we should know? (optional)"
                id="checkout-notes"
                error={errors.notes?.message}
              >
                <textarea
                  id="checkout-notes"
                  rows={3}
                  maxLength={500}
                  className={`${inputCls(!!errors.notes)} resize-y`}
                  aria-describedby={errors.notes ? 'checkout-notes-error' : undefined}
                  aria-invalid={!!errors.notes}
                  {...register('notes')}
                />
              </Field>

              {/* Consent */}
              <div>
                <div className="flex items-start gap-3 pt-1">
                  <input
                    id="checkout-consent"
                    type="checkbox"
                    aria-required="true"
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? 'checkout-consent-error' : undefined}
                    className="mt-1 h-4 w-4 cursor-pointer accent-[var(--primary)]"
                    {...register('consent')}
                  />
                  <label
                    htmlFor="checkout-consent"
                    className="cursor-pointer text-xs leading-relaxed text-[var(--ink-2)]"
                  >
                    I agree that Svastha One may contact me about this request and
                    store these details.{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-[var(--primary)]"
                    >
                      See Privacy.
                    </a>
                  </label>
                </div>
                {errors.consent?.message && (
                  <p
                    id="checkout-consent-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[var(--error)]"
                  >
                    {errors.consent.message}
                  </p>
                )}
              </div>

              <NeuButton
                type="submit"
                className="w-full"
                size="lg"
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
                  'Send my plan'
                )}
              </NeuButton>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

function Field({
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

function inputCls(hasError: boolean) {
  return `w-full min-h-[46px] rounded-[4px] border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-[var(--primary)] focus-visible:outline-offset-1 font-[inherit] transition-colors ${
    hasError
      ? 'border-[var(--error)] bg-[var(--error-soft)]/50'
      : 'border-[var(--line-strong)]/60 hover:border-[var(--line-strong)]'
  }`;
}

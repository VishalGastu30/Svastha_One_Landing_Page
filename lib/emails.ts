/**
 * sendMail() — single email abstraction.
 * Uses Resend if RESEND_API_KEY is set, else falls back to
 * Nodemailer with Gmail SMTP (GMAIL_USER + GMAIL_APP_PASSWORD).
 * On total failure: appends to FALLBACK_WEBHOOK_URL (optional) and throws.
 */

import { formatINR } from './format';
import type { CartInput, CartResult } from './pricing';
import { isFoundingAvailable, getFoundingSpotsLeft } from './pricing.config';

// ─── Escape helper ─────────────────────────────────────────────────────────────
function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ─── Transport ────────────────────────────────────────────────────────────────
export interface MailOptions {
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}

export async function sendMail(opts: MailOptions): Promise<void> {
  const { RESEND_API_KEY, GMAIL_USER, GMAIL_APP_PASSWORD, FALLBACK_WEBHOOK_URL } = process.env;

  try {
    if (RESEND_API_KEY) {
      await sendWithResend(opts, RESEND_API_KEY);
    } else if (GMAIL_USER && GMAIL_APP_PASSWORD) {
      await sendWithNodemailer(opts, GMAIL_USER, GMAIL_APP_PASSWORD);
    } else {
      throw new Error('No email provider configured. Set RESEND_API_KEY or GMAIL_USER + GMAIL_APP_PASSWORD.');
    }
  } catch (err) {
    // Best-effort fallback: post to webhook (e.g. a Google Sheet Apps Script)
    if (FALLBACK_WEBHOOK_URL) {
      try {
        await fetch(FALLBACK_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: opts.to,
            subject: opts.subject,
            error: err instanceof Error ? err.message : String(err),
            timestamp: new Date().toISOString(),
          }),
        });
      } catch {
        // swallow — webhook failure is not fatal
      }
    }
    throw err;
  }
}

async function sendWithResend(opts: MailOptions, apiKey: string): Promise<void> {
  const FROM = process.env.FROM_EMAIL || 'Svastha One <noreply@svasthaone.in>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [opts.to],
      reply_to: opts.replyTo,
      subject: opts.subject,
      html: opts.html,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend error ${res.status}: ${body}`);
  }
}

async function sendWithNodemailer(
  opts: MailOptions,
  user: string,
  pass: string
): Promise<void> {
  // Dynamic import so nodemailer is tree-shaken when not needed
  const nodemailer = await import('nodemailer');
  const transporter = nodemailer.default.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
  await transporter.sendMail({
    from: `Svastha One <${user}>`,
    to: opts.to,
    replyTo: opts.replyTo,
    subject: opts.subject,
    html: opts.html,
  });
}

// ─── Shared styles ─────────────────────────────────────────────────────────────
const CSS = `
  body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f9f9f7; margin: 0; padding: 0; }
  .wrap { max-width: 600px; margin: 0 auto; padding: 32px 16px; }
  .card { background: #fff; border-radius: 16px; padding: 32px; border: 1px solid #e8e8e4; }
  h1 { font-size: 22px; font-weight: 800; color: #111; margin: 0 0 4px; }
  .sub { font-size: 14px; color: #666; margin: 0 0 24px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; padding: 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #888; border-bottom: 1px solid #eee; }
  td { padding: 8px 0; color: #333; border-bottom: 1px solid #f0f0ee; vertical-align: top; }
  td.amount { text-align: right; font-variant-numeric: tabular-nums; }
  .total-row td { font-weight: 700; color: #111; font-size: 16px; border-bottom: none; }
  .offer { color: #1a7a4a; font-weight: 600; font-size: 13px; }
  .note { background: #f9f9f7; border-radius: 10px; padding: 12px 16px; font-size: 13px; color: #555; margin-top: 16px; }
  .ref { font-family: monospace; font-size: 13px; background: #f3f4f6; padding: 2px 8px; border-radius: 6px; }
  .footer { font-size: 12px; color: #888; margin-top: 24px; text-align: center; }
  .cta { display: inline-block; background: #1b7a4c; color: #fff; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 14px; margin-top: 20px; }
`;

// ─── Checkout email templates ───────────────────────────────────────────────────
export function buildClinicEmail(params: {
  contact: { name: string; clinic: string; email: string; phone: string; city: string; notes?: string };
  cart: CartInput;
  result: CartResult;
  reference: string;
}): string {
  const { contact, cart, result, reference } = params;

  const recurringRows = result.recurringLines
    .map(
      (l) => `
      <tr>
        <td>${esc(l.label)}</td>
        <td class="amount">${formatINR(l.amount)}</td>
        ${l.regularAmount !== undefined ? `<td class="amount offer" style="text-decoration:line-through;color:#999">${formatINR(l.regularAmount)}</td>` : ''}
      </tr>`
    )
    .join('');

  const oneTimeRows = result.oneTimeLines
    .map(
      (l) => `
      <tr>
        <td>${esc(l.label)}</td>
        <td class="amount">${formatINR(l.amount)}</td>
      </tr>`
    )
    .join('');

  const cycleLabel = cart.cycle === 'yearly' ? 'yearly (pay 10, get 12 months)' : 'monthly';

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>${CSS}</style></head>
<body>
<div class="wrap">
  <div class="card">
    <h1>Your plan request is in.</h1>
    <p class="sub">Hi ${esc(contact.name)}, we received your plan request for <strong>${esc(contact.clinic)}</strong>. We'll confirm within one working day.</p>

    <p style="font-size:14px;color:#555;margin-bottom:16px;">
      Reference: <span class="ref">${esc(reference)}</span> &nbsp;·&nbsp; Billing: ${esc(cycleLabel)}
    </p>

    <table>
      <thead><tr><th>Item</th><th style="text-align:right">Amount (+ GST)</th></tr></thead>
      <tbody>
        ${recurringRows}
        <tr><td style="font-size:12px;color:#999;padding-top:4px">GST 18%</td><td class="amount" style="font-size:12px;color:#999">${formatINR(result.recurringGst)}</td></tr>
        <tr class="total-row"><td>${cart.cycle === 'yearly' ? 'Yearly total (recurring)' : 'Monthly total (recurring)'}</td><td class="amount">${formatINR(result.recurringTotal)}</td></tr>
        ${
          oneTimeRows
            ? `${oneTimeRows}
        <tr><td style="font-size:12px;color:#999;padding-top:4px">One-time GST 18%</td><td class="amount" style="font-size:12px;color:#999">${formatINR(result.oneTimeGst)}</td></tr>
        <tr><td>One-time setup total</td><td class="amount">${formatINR(result.oneTimeTotal)}</td></tr>`
            : ''
        }
        <tr class="total-row" style="border-top:2px solid #eee"><td>First invoice total</td><td class="amount">${formatINR(result.firstInvoiceTotal)}</td></tr>
      </tbody>
    </table>

    ${result.offerApplied ? `<p class="offer" style="margin-top:12px">✓ Founding offer applied — you save ${formatINR(result.offerSavings)}.</p>` : ''}

    <div class="note">
      <strong>What happens next:</strong><br>
      1. We'll verify your details and prepare your plan confirmation.<br>
      2. You'll receive a formal quote (not this email) within one working day.<br>
      3. We'll schedule a 15-minute call to walk you through setup.<br>
      4. Your 14-day free trial starts on day one — no payment before day 14.<br>
      Minimum subscription period: 3 months.
    </div>

    ${
      result.notes.length > 0
        ? `<div class="note" style="margin-top:12px"><strong>Notes:</strong><br>${result.notes.map(esc).join('<br>')}</div>`
        : ''
    }

    ${contact.notes ? `<div class="note" style="margin-top:12px"><strong>Your note:</strong><br>${esc(contact.notes)}</div>` : ''}

    <p class="note" style="margin-top:16px;font-size:12px;color:#888">
      This is a summary of your request, not a tax invoice. Prices are confirmed when we reply.<br>
      All prices are in INR and include GST at 18%.
    </p>
  </div>
  <p class="footer">Svastha One &mdash; The front desk for dental clinics.<br>Questions? Reply to this email or WhatsApp us.</p>
</div>
</body></html>`;
}

export function buildTeamEmail(params: {
  contact: { name: string; clinic: string; email: string; phone: string; city: string; notes?: string };
  cart: CartInput;
  result: CartResult;
  reference: string;
  foundingAvailableAtRequest: boolean;
  spotsLeftAtRequest: number;
}): string {
  const { contact, cart, result, reference, foundingAvailableAtRequest, spotsLeftAtRequest } = params;
  const cycleLabel = cart.cycle === 'yearly' ? 'Yearly' : 'Monthly';
  const branchCount = cart.branches.length;

  const lineRows = result.recurringLines
    .map((l) => `<tr><td>${esc(l.label)}</td><td class="amount">${formatINR(l.amount)}</td></tr>`)
    .join('');
  const otRows = result.oneTimeLines
    .map((l) => `<tr><td>${esc(l.label)}</td><td class="amount">${formatINR(l.amount)}</td></tr>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>${CSS}</style></head>
<body>
<div class="wrap">
  <div class="card">
    <h1>New plan request 🦷</h1>
    <p class="sub">Reference: <span class="ref">${esc(reference)}</span></p>

    <table>
      <tbody>
        <tr><td><strong>Name</strong></td><td>${esc(contact.name)}</td></tr>
        <tr><td><strong>Clinic</strong></td><td>${esc(contact.clinic)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${esc(contact.phone)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${esc(contact.email)}</td></tr>
        <tr><td><strong>City</strong></td><td>${esc(contact.city)}</td></tr>
        <tr><td><strong>Branches</strong></td><td>${branchCount} (${cart.branches.map(esc).join(', ')})</td></tr>
        <tr><td><strong>Billing cycle</strong></td><td>${cycleLabel}</td></tr>
        <tr><td><strong>Studio interest</strong></td><td>${cart.studioInterest ? 'YES' : 'No'}</td></tr>
        <tr><td><strong>Founding offer</strong></td><td>${cart.founding ? `Requested (available at time: ${foundingAvailableAtRequest ? 'yes' : 'NO'}, spots left: ${spotsLeftAtRequest})` : 'Not requested'}</td></tr>
        <tr><td><strong>Discover sites</strong></td><td>${cart.discoverCount}</td></tr>
      </tbody>
    </table>

    <h2 style="font-size:16px;margin-top:24px;margin-bottom:8px">Plan breakdown</h2>
    <table>
      <thead><tr><th>Item</th><th style="text-align:right">Amount</th></tr></thead>
      <tbody>
        ${lineRows}
        <tr><td style="color:#888;font-size:12px">GST 18%</td><td class="amount" style="color:#888;font-size:12px">${formatINR(result.recurringGst)}</td></tr>
        <tr class="total-row"><td>Recurring total</td><td class="amount">${formatINR(result.recurringTotal)}</td></tr>
        ${otRows ? `${otRows}<tr class="total-row"><td>One-time total</td><td class="amount">${formatINR(result.oneTimeTotal)}</td></tr>` : ''}
        <tr class="total-row" style="border-top:2px solid #eee"><td>First invoice</td><td class="amount">${formatINR(result.firstInvoiceTotal)}</td></tr>
      </tbody>
    </table>

    ${result.offerApplied ? `<p class="offer" style="margin-top:12px">Founding offer applied — savings: ${formatINR(result.offerSavings)}.</p>` : ''}
    ${contact.notes ? `<div class="note" style="margin-top:12px"><strong>Notes from customer:</strong><br>${esc(contact.notes)}</div>` : ''}

    <div class="note" style="margin-top:16px;font-size:12px;">
      <strong>Raw cart JSON:</strong><br>
      <pre style="white-space:pre-wrap;word-break:break-all;font-size:11px">${esc(JSON.stringify(cart, null, 2))}</pre>
    </div>
  </div>
  <p class="footer">Svastha One internal &mdash; ${new Date().toISOString()}</p>
</div>
</body></html>`;
}

// ─── Contact form email templates ──────────────────────────────────────────────
export function buildContactTeamEmail(params: {
  name: string;
  clinic: string;
  phone: string;
  email: string;
  city: string;
  branches: string;
  message: string;
  reference: string;
}): string {
  const { name, clinic, phone, email, city, branches, message, reference } = params;
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>${CSS}</style></head>
<body>
<div class="wrap">
  <div class="card">
    <h1>New contact message</h1>
    <p class="sub">Reference: <span class="ref">${esc(reference)}</span></p>
    <table>
      <tbody>
        <tr><td><strong>Name</strong></td><td>${esc(name)}</td></tr>
        <tr><td><strong>Clinic</strong></td><td>${esc(clinic)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${esc(phone)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${esc(email)}</td></tr>
        <tr><td><strong>City</strong></td><td>${esc(city)}</td></tr>
        ${branches ? `<tr><td><strong>Branches</strong></td><td>${esc(branches)}</td></tr>` : ''}
        <tr><td><strong>Message</strong></td><td style="white-space:pre-wrap">${esc(message)}</td></tr>
      </tbody>
    </table>
  </div>
  <p class="footer">Svastha One internal &mdash; ${new Date().toISOString()}</p>
</div>
</body></html>`;
}

export function buildContactAutoReply(params: {
  name: string;
  reference: string;
}): string {
  const { name, reference } = params;
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>${CSS}</style></head>
<body>
<div class="wrap">
  <div class="card">
    <h1>Got your message.</h1>
    <p class="sub">Hi ${esc(name)}, thanks for reaching out to Svastha One.</p>
    <p style="font-size:14px;color:#555;">
      Your reference: <span class="ref">${esc(reference)}</span><br><br>
      We read every message personally and usually reply within one working day.
      If it's urgent, WhatsApp or call us directly.
    </p>
    <div class="note">
      <strong>What to expect:</strong><br>
      We'll reply to this email address with answers to your questions.<br>
      If you'd like a demo, we'll schedule a 15-minute call at your convenience.
    </div>
  </div>
  <p class="footer">Svastha One &mdash; The front desk for dental clinics.</p>
</div>
</body></html>`;
}

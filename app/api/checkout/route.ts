import { NextRequest, NextResponse } from 'next/server';
import { checkoutPayloadSchema } from '@/lib/validators';
import { computeCart } from '@/lib/pricing';
import { isFoundingAvailable, getFoundingSpotsLeft } from '@/lib/pricing.config';
import { sendMail, buildClinicEmail, buildTeamEmail } from '@/lib/emails';

// ─── In-memory rate limit (5 req / IP / 10 min) ────────────────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

// ─── Reference generator ───────────────────────────────────────────────────────
function generateRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SVO-${yy}${mm}${dd}-${rand}`;
}

export async function POST(req: NextRequest) {
  // ─── IP rate limit ──────────────────────────────────────────────────────────
  const forwarded = req.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { message: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  // ─── Parse & validate ───────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = checkoutPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Validation failed.', errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { cart, contact, hp, startedAt } = parsed.data;

  // ─── Honeypot + timing ──────────────────────────────────────────────────────
  if (hp && hp.length > 0) {
    // Bot detected — fake success
    return NextResponse.json({ ok: true, reference: 'SVO-000000-XXXX' });
  }
  if (Date.now() - startedAt < 3000) {
    return NextResponse.json(
      { message: 'Form submitted too quickly. Please try again.' },
      { status: 400 }
    );
  }

  // ─── Check founding availability server-side ────────────────────────────────
  const foundingAvailableNow = isFoundingAvailable();
  const spotsLeft = getFoundingSpotsLeft();

  if (cart.founding && !foundingAvailableNow) {
    // Recompute without founding so client can update
    const recalculated = computeCart({ ...cart, founding: false }, false);
    return NextResponse.json(
      {
        message:
          'The founding spots have just been filled. Your cart has been updated to the regular price — please review and re-submit.',
        recalculatedResult: recalculated,
      },
      { status: 409 }
    );
  }

  // ─── Server-side price computation (browser totals ignored) ────────────────
  const result = computeCart(cart, foundingAvailableNow);
  const reference = generateRef();

  // ─── Send emails ────────────────────────────────────────────────────────────
  const TEAM_EMAIL = process.env.TEAM_EMAIL || 'team@svasthaone.in';
  const clinicHtml = buildClinicEmail({ contact, cart, result, reference });
  const teamHtml = buildTeamEmail({
    contact,
    cart,
    result,
    reference,
    foundingAvailableAtRequest: foundingAvailableNow,
    spotsLeftAtRequest: spotsLeft,
  });

  const errors: string[] = [];

  try {
    await sendMail({
      to: contact.email,
      replyTo: TEAM_EMAIL,
      subject: `Your Svastha One plan request — ${reference}`,
      html: clinicHtml,
    });
  } catch (err) {
    errors.push(`Clinic email failed: ${err instanceof Error ? err.message : String(err)}`);
  }

  try {
    await sendMail({
      to: TEAM_EMAIL,
      replyTo: contact.email,
      subject: `New plan request: ${contact.clinic} · ${cart.branches.length} branch · ${cart.cycle} · ${reference}`,
      html: teamHtml,
    });
  } catch (err) {
    errors.push(`Team email failed: ${err instanceof Error ? err.message : String(err)}`);
  }

  // Both emails failed — return 500 but keep reference
  if (errors.length === 2) {
    console.error('[checkout] Both emails failed:', errors);
    return NextResponse.json(
      {
        message:
          'Your request was recorded but we could not send confirmation emails right now. Please note your reference and contact us directly.',
        reference,
        errors,
      },
      { status: 500 }
    );
  }

  // Partial failure — still a success from customer perspective
  if (errors.length === 1) {
    console.error('[checkout] One email failed:', errors[0]);
  }

  return NextResponse.json({ ok: true, reference });
}

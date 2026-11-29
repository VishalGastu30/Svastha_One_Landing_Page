import { NextRequest, NextResponse } from 'next/server';
import { contactPayloadSchema } from '@/lib/validators';
import { sendMail, buildContactTeamEmail, buildContactAutoReply } from '@/lib/emails';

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

function generateRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SVO-C-${yy}${mm}${dd}-${rand}`;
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

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Validation failed.', errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, clinic, phone, email, city, branches, message, hp, startedAt } = parsed.data;

  // ─── Honeypot + timing ──────────────────────────────────────────────────────
  if (hp && hp.length > 0) {
    return NextResponse.json({ ok: true, reference: 'SVO-C-000000-XXXX' });
  }
  if (Date.now() - startedAt < 3000) {
    return NextResponse.json(
      { message: 'Form submitted too quickly. Please try again.' },
      { status: 400 }
    );
  }

  const reference = generateRef();
  const TEAM_EMAIL = process.env.TEAM_EMAIL || 'team@svasthaone.in';

  const teamHtml = buildContactTeamEmail({ name, clinic, phone, email, city, branches: branches ?? '', message, reference });
  const replyHtml = buildContactAutoReply({ name, reference });

  const errors: string[] = [];

  try {
    await sendMail({
      to: TEAM_EMAIL,
      replyTo: email,
      subject: `Contact: ${clinic} — ${name} (${reference})`,
      html: teamHtml,
    });
  } catch (err) {
    errors.push(`Team email: ${err instanceof Error ? err.message : String(err)}`);
  }

  try {
    await sendMail({
      to: email,
      replyTo: TEAM_EMAIL,
      subject: `Got your message — Svastha One (${reference})`,
      html: replyHtml,
    });
  } catch (err) {
    errors.push(`Auto-reply: ${err instanceof Error ? err.message : String(err)}`);
  }

  if (errors.length === 2) {
    console.error('[contact] Both emails failed:', errors);
    return NextResponse.json(
      {
        message:
          'Your message was received but we could not send confirmation emails. Please note your reference and try again or reach us directly.',
        reference,
      },
      { status: 500 }
    );
  }

  if (errors.length === 1) {
    console.error('[contact] One email failed:', errors[0]);
  }

  return NextResponse.json({ ok: true, reference });
}

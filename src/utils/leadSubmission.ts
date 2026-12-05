import { SITE_CONFIG } from '../config/site';
import { validateName, validatePhone, validateEmail } from './formValidation';

export type LeadFormKind = 'franchise' | 'consult' | 'investor';

export interface LeadSubmissionPayload {
  kind: LeadFormKind;
  name: string;
  phone: string;
  email?: string;
  city?: string;
  model?: string;
  budget?: string;
  consultType?: string;
  detail?: string;
  website?: string;
}

export interface LeadSubmissionResult {
  ok: boolean;
  error?: string;
}

const SUBJECT_LABELS: Record<LeadFormKind, string> = {
  franchise: 'Aceveda Franchise Inquiry',
  consult: 'Aceveda Consultation Request',
  investor: 'Aceveda Investor & Partnership Inquiry',
};

/** Build a fallback mailto link addressed to SITE_CONFIG.contact.email. */
export function buildMailtoHref(payload: LeadSubmissionPayload): string {
  const subject = `[${SUBJECT_LABELS[payload.kind]}] ${payload.name.trim()}${
    payload.city?.trim() ? ` (${payload.city.trim()})` : ''
  }`;
  const lines = [
    `Form Type: ${SUBJECT_LABELS[payload.kind]}`,
    `Full Name: ${payload.name.trim()}`,
    `Phone / WhatsApp: ${payload.phone.trim()}`,
    payload.email?.trim() ? `Email: ${payload.email.trim()}` : null,
    payload.city?.trim() ? `City: ${payload.city.trim()}` : null,
    payload.model ? `Preferred Model: ${payload.model}` : null,
    payload.budget ? `Investment Budget: ${payload.budget}` : null,
    payload.consultType ? `Consultation Type: ${payload.consultType}` : null,
    payload.detail?.trim() ? `Details / Health Concern: ${payload.detail.trim()}` : null,
  ].filter(Boolean);

  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Submit a lead payload:
 * 1. First attempts our authenticated Vercel SMTP endpoint (/api/send-lead), which emails
 *    directly from info@aceveda.co to info@aceveda.co via GoDaddy Titan SMTP (Primary Inbox).
 * 2. If SMTP isn't configured yet on the host (HTTP 503/404/fallback), seamlessly falls back
 *    to FormSubmit AJAX so leads are still delivered without interruption.
 */
export async function submitLeadEmail(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  if (payload.website?.trim()) {
    return { ok: false, error: 'Spam check triggered.' };
  }

  const nameErr = validateName(payload.name);
  if (nameErr) return { ok: false, error: nameErr };

  const phoneErr = validatePhone(payload.phone);
  if (phoneErr) return { ok: false, error: phoneErr };

  const emailErr = validateEmail(payload.email || '', true);
  if (emailErr) return { ok: false, error: emailErr };

  const sourceUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://www.aceveda.co/';

  // 1. Primary path: First-party Vercel SMTP endpoint (authenticated via Titan SMTP)
  try {
    const smtpRes = await fetch('/api/send-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        sourceUrl,
      }),
    });

    const smtpJson = (await smtpRes.json().catch(() => null)) as {
      ok?: boolean;
      fallback?: boolean;
      error?: string;
    } | null;

    if (smtpRes.ok && smtpJson?.ok) {
      return { ok: true };
    }

    // If /api/send-lead explicitly rejected invalid input (400), return the validation error
    if (smtpRes.status === 400 && smtpJson?.error) {
      return { ok: false, error: smtpJson.error };
    }
  } catch {
    // Fall through to FormSubmit backup
  }

  // 2. Fallback path: FormSubmit AJAX relay
  const endpoint = `https://formsubmit.co/ajax/${SITE_CONFIG.contact.email}`;
  const subject = `[${SUBJECT_LABELS[payload.kind]}] ${payload.name.trim()}${
    payload.city?.trim() ? ` (${payload.city.trim()})` : ''
  }`;

  const body: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    'Inquiry Type': SUBJECT_LABELS[payload.kind],
    Name: payload.name.trim(),
    'Phone / WhatsApp': payload.phone.trim(),
    Email: payload.email?.trim() || 'Not provided',
    City: payload.city?.trim() || 'Not specified',
    'Submitted Page': sourceUrl,
  };

  if (payload.email?.trim()) {
    body._replyto = payload.email.trim();
  }
  if (payload.model) body['Franchise Model'] = payload.model;
  if (payload.budget) body['Investment Budget'] = payload.budget;
  if (payload.consultType) body['Consultation Mode'] = payload.consultType;
  if (payload.detail?.trim()) {
    body[payload.kind === 'investor' ? 'Partnership Model' : 'Health Concern / Doctor'] =
      payload.detail.trim();
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const succeeded =
      response.ok && (data?.success === true || data?.success === 'true');

    if (!succeeded) {
      return {
        ok: false,
        error:
          data?.message ||
          `Unable to deliver automatically right now. Please click "Send via Email App" to email ${SITE_CONFIG.contact.email} directly.`,
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: `Network error while sending to ${SITE_CONFIG.contact.email}. Please use "Send via Email App" or WhatsApp below.`,
    };
  }
}

import { SITE_CONFIG } from '../config/site';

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

/** Submit a lead payload via FormSubmit AJAX directly to info@aceveda.co. */
export async function submitLeadEmail(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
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
    'Submitted Page':
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://acevedacorporate.vercel.app',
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

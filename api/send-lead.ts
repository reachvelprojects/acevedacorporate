import nodemailer from 'nodemailer';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

interface LeadRequestBody {
  kind?: 'franchise' | 'consult' | 'investor';
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  model?: string;
  budget?: string;
  consultType?: string;
  detail?: string;
  sourceUrl?: string;
  website?: string;
}

function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '').slice(0, 15);
  return hasPlus ? `+${digits}` : digits;
}

function validateServerLead(
  name: string,
  phone: string,
  email: string
): string | null {
  if (name.length < 2 || /https?:\/\/|www\./i.test(name)) {
    return 'Please enter a valid full name.';
  }

  const digits = normalizePhone(phone).replace(/\D/g, '');
  if (
    digits.length < 10 ||
    digits.length > 15 ||
    /^(\d)\1+$/.test(digits) ||
    (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) ||
    (digits.length === 12 && digits.startsWith('91') && !/^91[6-9]\d{9}$/.test(digits))
  ) {
    return 'Please enter a valid 10–15 digit mobile number.';
  }

  const emailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]{0,62}[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  if (!email || email.includes('..') || !emailRegex.test(email)) {
    return 'Please enter a valid email address.';
  }

  return null;
}

const INQUIRY_LABELS: Record<string, string> = {
  franchise: 'Aceveda Franchise Inquiry',
  consult: 'Aceveda Consultation Request',
  investor: 'Aceveda Investor & Partnership Inquiry',
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanValue(val?: string): string {
  return typeof val === 'string' ? val.trim().slice(0, 500) : '';
}

function parseBody(raw: unknown): LeadRequestBody {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as LeadRequestBody;
    } catch {
      return {};
    }
  }
  if (typeof raw === 'object') {
    return raw as LeadRequestBody;
  }
  return {};
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const smtpPass = process.env.SMTP_PASS || process.env.TITAN_EMAIL_PASSWORD;
  const smtpUser = process.env.SMTP_USER || 'info@aceveda.co';
  const configuredHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const toEmail = process.env.LEAD_TO_EMAIL || 'info@aceveda.co';

  if (!smtpPass) {
    res.status(503).json({
      ok: false,
      fallback: true,
      error: 'Direct SMTP relay not configured yet',
    });
    return;
  }

  const payload = parseBody(req.body);
  if (cleanValue(payload.website)) {
    res.status(400).json({ ok: false, error: 'Invalid submission.' });
    return;
  }

  const kind = payload.kind && INQUIRY_LABELS[payload.kind] ? payload.kind : 'consult';
  const inquiryLabel = INQUIRY_LABELS[kind];
  const name = cleanValue(payload.name);
  const phone = normalizePhone(cleanValue(payload.phone));
  const email = cleanValue(payload.email);

  const validationError = validateServerLead(name, phone, email);
  if (validationError) {
    res.status(400).json({ ok: false, error: validationError });
    return;
  }

  const city = cleanValue(payload.city);
  const model = cleanValue(payload.model);
  const budget = cleanValue(payload.budget);
  const consultType = cleanValue(payload.consultType);
  const detail = cleanValue(payload.detail);
  const sourceUrl = cleanValue(payload.sourceUrl) || 'https://www.aceveda.co/';

  const subject = `[${inquiryLabel}] ${name}${city ? ` (${city})` : ''}`;

  const rows: Array<[string, string]> = [
    ['Inquiry Type', inquiryLabel],
    ['Full Name', name],
    ['Phone / WhatsApp', phone],
    ['Email', email || 'Not provided'],
    ['City', city || 'Not specified'],
  ];

  if (model) rows.push(['Franchise Model', model]);
  if (budget) rows.push(['Investment Budget', budget]);
  if (consultType) rows.push(['Consultation Mode', consultType]);
  if (detail) {
    rows.push([
      kind === 'investor' ? 'Partnership Model' : 'Health Concern / Doctor',
      detail,
    ]);
  }
  rows.push(['Submitted Page', sourceUrl]);

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #f0e4e4;font-weight:700;color:#7a1f1f;width:190px;vertical-align:top;">${escapeHtml(
            k
          )}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #f0e4e4;color:#261214;">${escapeHtml(
            v
          )}</td>
        </tr>`
    )
    .join('');

  const htmlBody = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #ead8d8;border-radius:14px;overflow:hidden;">
      <div style="background:#7a1f1f;color:#ffffff;padding:20px 24px;border-bottom:4px solid #f2c679;">
        <div style="font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#f2c679;">Dr. Shreevarma's Aceveda • Website Lead</div>
        <h2 style="margin:6px 0 0;font-size:20px;font-weight:700;">${escapeHtml(subject)}</h2>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRows}
        </table>
      </div>
      <div style="padding:14px 24px;background:#fdf8f5;color:#5c494b;font-size:12px;border-top:1px solid #f0e4e4;">
        Sent directly from aceveda.co via authenticated SMTP.
      </div>
    </div>
  `;

  const candidateHosts = configuredHost
    ? [configuredHost]
    : ['smtpout.secureserver.net', 'smtp.titan.email'];

  let lastError: unknown = null;

  for (const host of candidateHosts) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port: smtpPort,
        secure: smtpPort === 465,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Aceveda Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: email && email.includes('@') ? email : undefined,
        subject,
        text: textBody,
        html: htmlBody,
      });

      res.status(200).json({ ok: true, host });
      return;
    } catch (err) {
      lastError = err;
      console.error(`SMTP send failed on ${host}:`, err);
    }
  }

  const errObj = (lastError || {}) as { code?: string; responseCode?: number; message?: string };
  res.status(502).json({
    ok: false,
    fallback: true,
    error: 'Direct SMTP delivery failed.',
    code: errObj.code || errObj.responseCode || 'SMTP_ERROR',
    detail: typeof errObj.message === 'string' ? errObj.message.slice(0, 180) : undefined,
  });
}

/** Strict input sanitizers and validators to block spam and invalid form inputs. */

export function sanitizeNameInput(raw: string): string {
  return raw.replace(/[0-9<>/\\:;@#$%^*=+{}[\]|~!?]/g, '').slice(0, 80);
}

export function sanitizePhoneInput(raw: string): string {
  const trimmed = raw.trimStart();
  const hasPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '').slice(0, 15);
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
}

export function sanitizeEmailInput(raw: string): string {
  const cleaned = raw
    .replace(/\s+/g, '')
    .replace(/[^a-zA-Z0-9.!#$%&'*+/=?^_`{|}~@-]/g, '')
    .slice(0, 120);
  const atIndex = cleaned.indexOf('@');
  if (atIndex === -1) return cleaned;
  return cleaned.slice(0, atIndex + 1) + cleaned.slice(atIndex + 1).replace(/@/g, '');
}

export function validateName(raw: string, label = 'Name'): string | null {
  const trimmed = raw.trim();
  if (trimmed.length < 2) return `${label} must be at least 2 characters.`;
  if (/https?:\/\/|www\./i.test(trimmed)) return `Links are not allowed in ${label.toLowerCase()}.`;
  return null;
}

export function validatePhone(raw: string): string | null {
  const cleaned = sanitizePhoneInput(raw);
  const digits = cleaned.replace(/\D/g, '');
  if (!digits) return 'Mobile number is required.';
  if (digits.length < 10 || digits.length > 15) {
    return 'Enter a valid 10-digit mobile number (or 10–15 digits with country code).';
  }
  if (/^(\d)\1+$/.test(digits)) {
    return 'Please enter a valid mobile number.';
  }
  if (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) {
    return '10-digit mobile number must start with 6, 7, 8, or 9.';
  }
  if (digits.length === 12 && digits.startsWith('91') && !/^91[6-9]\d{9}$/.test(digits)) {
    return 'Mobile number after +91 must start with 6, 7, 8, or 9.';
  }
  return null;
}

export function validateEmail(raw: string, required = true): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return required ? 'Email address is required.' : null;
  if (trimmed.includes('..')) return 'Enter a valid email address.';
  const emailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]{0,62}[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return 'Enter a valid email address (e.g. name@domain.com).';
  }
  return null;
}

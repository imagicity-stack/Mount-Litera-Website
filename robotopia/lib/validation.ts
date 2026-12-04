/**
 * Shared by the browser (instant feedback) and the API routes (the real check).
 * No secrets and no site.ts import here: this file ships to the browser.
 */

export type Errors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Indian mobile: 10 digits starting 6 to 9, with optional +91 / 91 / 0 in front. Returns +91XXXXXXXXXX or null. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s().-]/g, '');
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

function required(errors: Errors, key: string, value: string, label: string, max: number, min = 2) {
  if (!value) errors[key] = `Please enter your ${label}.`;
  else if (value.length < min) errors[key] = `${label[0].toUpperCase() + label.slice(1)} looks too short.`;
  else if (value.length > max) errors[key] = `Please keep this under ${max} characters.`;
}

function oneOf(errors: Errors, key: string, value: string, options: readonly string[], label: string) {
  if (!value || !options.includes(value)) errors[key] = `Please choose ${label}.`;
}

function contactBasics(input: Record<string, unknown>, errors: Errors) {
  const name = str(input.name);
  const email = str(input.email).toLowerCase();
  const phoneRaw = str(input.phone);
  const message = str(input.message);

  required(errors, 'name', name, 'name', 80);
  if (!email) errors.email = 'Please enter your email.';
  else if (!EMAIL.test(email) || email.length > 120) errors.email = 'Please enter a valid email address.';
  const phone = normalisePhone(phoneRaw);
  if (!phoneRaw) errors.phone = 'Please enter your phone number.';
  else if (!phone) errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  required(errors, 'message', message, 'message', 2000, 10);

  return { name, email, phone: phone ?? phoneRaw, message };
}

export type ContactData = {
  name: string;
  organisation: string;
  role: string;
  phone: string;
  email: string;
  queryType: string;
  message: string;
};

export function validateContact(
  input: Record<string, unknown>,
  opts: { roles: readonly string[]; queryTypes: readonly string[] }
): { ok: true; data: ContactData } | { ok: false; errors: Errors } {
  const errors: Errors = {};
  const base = contactBasics(input, errors);
  const organisation = str(input.organisation);
  const role = str(input.role);
  const queryType = str(input.queryType);

  required(errors, 'organisation', organisation, 'school or organisation', 120);
  oneOf(errors, 'role', role, opts.roles, 'your role');
  oneOf(errors, 'queryType', queryType, opts.queryTypes, 'a query type');

  return Object.keys(errors).length
    ? { ok: false, errors }
    : { ok: true, data: { ...base, organisation, role, queryType } };
}

export type SponsorData = {
  name: string;
  company: string;
  designation: string;
  phone: string;
  email: string;
  tier: string;
  message: string;
};

export function validateSponsor(
  input: Record<string, unknown>,
  opts: { tiers: readonly string[] }
): { ok: true; data: SponsorData } | { ok: false; errors: Errors } {
  const errors: Errors = {};
  const base = contactBasics(input, errors);
  const company = str(input.company);
  const designation = str(input.designation);
  const tier = str(input.tier);

  required(errors, 'company', company, 'company or brand', 120);
  required(errors, 'designation', designation, 'designation', 80);
  oneOf(errors, 'tier', tier, opts.tiers, 'a tier');

  return Object.keys(errors).length
    ? { ok: false, errors }
    : { ok: true, data: { ...base, company, designation, tier } };
}

/** Spam traps: a hidden field humans never fill, and a minimum time on the form. */
export const HONEYPOT_FIELD = 'website';
export const MIN_FILL_MS = 3000;

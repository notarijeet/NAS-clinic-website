import crypto from "node:crypto";

/**
 * Generates a unique 7-digit booking reference in the format NAS-XXXXXXX.
 */
export function generateBookingReference(): string {
  const digits = crypto.randomInt(1000000, 10000000);
  return `NAS-${digits}`;
}

/**
 * Normalises an Indian phone number string to its 10-digit local format.
 */
export function normalisePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

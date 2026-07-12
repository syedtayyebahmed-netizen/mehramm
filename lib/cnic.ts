import { createHmac } from "node:crypto";

export function normalizeCnic(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 13) throw new Error("CNIC must be 13 digits");
  return digits;
}

export function hashCnic(cnicNumber: string, secret: string): string {
  const normalized = normalizeCnic(cnicNumber);
  return createHmac("sha256", secret).update(normalized).digest("hex");
}

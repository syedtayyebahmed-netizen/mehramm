export function maskName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const initial = parts[0]?.[0]?.toUpperCase() ?? "";
  const surname = parts.length > 1 ? parts[parts.length - 1] : parts[0];
  return `${initial}. ${surname}`;
}

export function ageFromDob(dob: string | Date): number {
  const d = typeof dob === "string" ? new Date(dob) : dob;
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}

export function auraPalette(id: string): 1 | 2 | 3 | 4 | 5 {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return ((sum % 5) + 1) as 1 | 2 | 3 | 4 | 5;
}

export function initialsFromMasked(masked: string | null): string {
  const parts = (masked ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  const first = parts[0][0].toUpperCase();
  const last = parts[parts.length - 1][0].toUpperCase();
  return `${first}.${last}`;
}

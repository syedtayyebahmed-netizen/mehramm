export type PasswordStrength = { score: 0 | 1 | 2 | 3 | 4; remaining: number };

export function passwordStrength(pw: string): PasswordStrength {
  const remaining = Math.max(0, 8 - pw.length);
  if (pw.length === 0) return { score: 0, remaining };
  if (pw.length < 4) return { score: 1, remaining };
  if (pw.length < 8) return { score: 2, remaining };
  const classes = [/\d/, /[A-Z]/, /[^A-Za-z0-9]/].filter((re) => re.test(pw)).length;
  return { score: classes >= 2 ? 4 : 3, remaining };
}

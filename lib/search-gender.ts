/** Search gender: explicit ?gender param, else the member's preference, else "female". */
export function resolveSearchGender(param: string | undefined, pref: string | null | undefined): string {
  return param || pref || "female";
}

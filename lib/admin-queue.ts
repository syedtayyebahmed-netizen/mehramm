export type PendingRow = {
  id: string;
  full_name: string | null;
  city: string | null;
  date_of_birth: string | null;
  account_type: string;
  created_at: string;
};
export type QueueItem = PendingRow & { since: string };
type Review = { profile_id: string; decision: "approved" | "rejected" | "flagged"; created_at: string };
type Upload = { profile_id: string; uploaded_at: string };

const latest = (a: string | undefined, b: string) => (a === undefined || b > a ? b : a);

export function splitQueue(pending: PendingRow[], reviews: Review[], uploads: Upload[]) {
  const lastReview = new Map<string, Review>();
  for (const r of reviews) {
    const cur = lastReview.get(r.profile_id);
    if (!cur || r.created_at > cur.created_at) lastReview.set(r.profile_id, r);
  }
  const lastUpload = new Map<string, string>();
  for (const u of uploads) lastUpload.set(u.profile_id, latest(lastUpload.get(u.profile_id), u.uploaded_at));

  const verification: QueueItem[] = [];
  const flagged: QueueItem[] = [];
  for (const p of pending) {
    const rev = lastReview.get(p.id);
    if (rev?.decision === "flagged") flagged.push({ ...p, since: rev.created_at });
    else verification.push({ ...p, since: lastUpload.get(p.id) ?? p.created_at });
  }
  const byOldest = (a: QueueItem, b: QueueItem) => new Date(a.since).getTime() - new Date(b.since).getTime();
  return { verification: verification.sort(byOldest), flagged: flagged.sort(byOldest) };
}

export function formatWaiting(sinceIso: string, now: Date): { short: string; long: string } {
  const mins = Math.max(0, Math.floor((now.getTime() - new Date(sinceIso).getTime()) / 60000));
  const unit = (n: number, s: string, l: string) => ({ short: `${n}${s}`, long: `${n} ${l}${n === 1 ? "" : "s"}` });
  if (mins < 60) return unit(mins, "m", "minute");
  if (mins < 1440) return unit(Math.floor(mins / 60), "h", "hour");
  return unit(Math.floor(mins / 1440), "d", "day");
}

type Db = Awaited<ReturnType<typeof import("@/lib/supabase/server").createServerClient>>;

/** Pending-review profiles split into Verification and Flagged (reviewer session only). */
export async function loadQueue(supabase: Db) {
  const { data: pending } = await supabase
    .from("profiles")
    .select("id, full_name, city, date_of_birth, account_type, created_at")
    .eq("status", "pending_review");
  const rows = (pending ?? []) as PendingRow[];
  if (rows.length === 0) return splitQueue([], [], []);
  const ids = rows.map((r) => r.id);
  const [{ data: reviews }, { data: uploads }] = await Promise.all([
    supabase.from("verification_reviews").select("profile_id, decision, created_at").in("profile_id", ids),
    supabase.from("cnic_documents").select("profile_id, uploaded_at").in("profile_id", ids),
  ]);
  return splitQueue(rows, (reviews ?? []) as Review[], (uploads ?? []) as Upload[]);
}

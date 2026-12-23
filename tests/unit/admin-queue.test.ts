import { describe, it, expect } from "vitest";
import { splitQueue, formatWaiting, type PendingRow } from "@/lib/admin-queue";

const row = (id: string, created_at = "2026-12-01T00:00:00Z"): PendingRow => ({
  id, full_name: id, city: "Lahore", date_of_birth: "1999-06-02", account_type: "self", created_at,
});

describe("splitQueue", () => {
  it("latest decision decides the bucket", () => {
    const reviews = [
      { profile_id: "P", decision: "flagged" as const, created_at: "2026-12-02T00:00:00Z" },
      { profile_id: "P", decision: "approved" as const, created_at: "2026-12-03T00:00:00Z" },
    ];
    expect(splitQueue([row("P")], reviews, [])).toMatchObject({ verification: [{ id: "P" }], flagged: [] });
    const reversed = [
      { profile_id: "P", decision: "approved" as const, created_at: "2026-12-02T00:00:00Z" },
      { profile_id: "P", decision: "flagged" as const, created_at: "2026-12-03T00:00:00Z" },
    ];
    const r = splitQueue([row("P")], reversed, []);
    expect(r.verification).toEqual([]);
    expect(r.flagged[0].since).toBe("2026-12-03T00:00:00Z");
  });

  it("oldest first by since", () => {
    const uploads = [
      { profile_id: "A", uploaded_at: "2026-12-10T00:00:00Z" },
      { profile_id: "B", uploaded_at: "2026-12-05T00:00:00Z" },
    ];
    expect(splitQueue([row("A"), row("B")], [], uploads).verification.map((i) => i.id)).toEqual(["B", "A"]);
  });

  it("since falls back to created_at", () => {
    expect(splitQueue([row("A", "2026-12-04T00:00:00Z")], [], []).verification[0].since).toBe("2026-12-04T00:00:00Z");
  });

  it("splitQueue with no pending", () => {
    expect(splitQueue([], [], [])).toEqual({ verification: [], flagged: [] });
  });
});

describe("formatWaiting", () => {
  const now = new Date("2026-12-23T12:00:00Z");
  const ago = (ms: number) => new Date(now.getTime() - ms).toISOString();
  it("formats minutes, hours, days", () => {
    expect(formatWaiting(ago(30 * 60e3), now)).toEqual({ short: "30m", long: "30 minutes" });
    expect(formatWaiting(ago(3600e3), now).long).toBe("1 hour");
    expect(formatWaiting(ago(5 * 3600e3), now)).toEqual({ short: "5h", long: "5 hours" });
    expect(formatWaiting(ago(49 * 3600e3), now)).toEqual({ short: "2d", long: "2 days" });
    expect(formatWaiting(ago(24 * 3600e3), now).long).toBe("1 day");
    expect(formatWaiting(ago(60e3), now).long).toBe("1 minute");
  });
});

import { describe, it, expect, afterAll } from "vitest";
import { makeUser, cleanup, admin } from "./setup";

afterAll(() => cleanup("sl-"));

describe("shortlists RLS", () => {
  it("a member can save, read, and remove their own shortlist entries; others cannot see them", async () => {
    const a = await makeUser("sl-a@example.com");
    const b = await makeUser("sl-b@example.com");
    const target = await makeUser("sl-target@example.com");
    // A saves target
    const ins = await a.client.from("shortlists").insert({ member_id: a.id, profile_id: target.id });
    expect(ins.error).toBeNull();
    // A sees it
    const aRead = await a.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(aRead.data?.map((r) => r.profile_id)).toContain(target.id);
    // B cannot see A's shortlist
    const bRead = await b.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(bRead.data ?? []).toEqual([]);
    // A cannot insert on B's behalf (RLS with check)
    const spoof = await a.client.from("shortlists").insert({ member_id: b.id, profile_id: target.id });
    expect(spoof.error).not.toBeNull();
    // A removes
    const del = await a.client.from("shortlists").delete().eq("member_id", a.id).eq("profile_id", target.id);
    expect(del.error).toBeNull();
    const aRead2 = await a.client.from("shortlists").select("profile_id").eq("member_id", a.id);
    expect(aRead2.data ?? []).toEqual([]);
  });
});

describe("shortlists delete isolation", () => {
  it("member B deleting A's row affects 0 rows and A's row survives", async () => {
    const a = await makeUser("sl-del-a@example.com");
    const b = await makeUser("sl-del-b@example.com");
    const target = await makeUser("sl-del-target@example.com");
    const ins = await a.client.from("shortlists").insert({ member_id: a.id, profile_id: target.id });
    expect(ins.error).toBeNull();
    const del = await b.client.from("shortlists").delete().eq("member_id", a.id).eq("profile_id", target.id).select();
    expect(del.error).toBeNull();
    expect(del.data ?? []).toHaveLength(0);
    const { data } = await admin().from("shortlists").select("profile_id").eq("member_id", a.id).eq("profile_id", target.id);
    expect(data).toHaveLength(1);
  });
});

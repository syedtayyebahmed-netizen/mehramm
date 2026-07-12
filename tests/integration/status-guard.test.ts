import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let memberId: string, memberClient: any;

beforeAll(async () => {
  const m = await makeUser("guard-member@example.com");
  memberId = m.id;
  memberClient = m.client;
});
afterAll(() => cleanup("guard-"));

describe("profile status guard", () => {
  it("a member cannot change their own status to verified", async () => {
    const { error } = await memberClient.from("profiles").update({ status: "verified" }).eq("id", memberId);
    expect(error).not.toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", memberId).single();
    expect(data?.status).toBe("draft");
  });
  it("a member can still edit their own non-privileged fields", async () => {
    const { error } = await memberClient.from("profiles").update({ full_name: "Guard Tester", city: "Karachi" }).eq("id", memberId);
    expect(error).toBeNull();
  });
  it("a member CAN set their own account_type during onboarding", async () => {
    // account_type is a legitimate onboarding field (self vs guardian), not a
    // trust column — the status guard (0005) must not block it.
    const { error } = await memberClient.from("profiles").update({ account_type: "guardian" }).eq("id", memberId);
    expect(error).toBeNull();
    const { data } = await admin().from("profiles").select("account_type").eq("id", memberId).single();
    expect(data?.account_type).toBe("guardian");
  });
  it("a member CAN submit for review (draft -> pending_review)", async () => {
    // The submitCnic flow moves the member's own profile into pending_review.
    // Guard 0006 allows this while still blocking verified/rejected.
    const { id, client } = await makeUser("guard-submit@example.com");
    const { error } = await client.from("profiles").update({ status: "pending_review" }).eq("id", id);
    expect(error).toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", id).single();
    expect(data?.status).toBe("pending_review");
  });
  it("a member still cannot self-verify even via the submit path", async () => {
    const { id, client } = await makeUser("guard-noverify@example.com");
    const { error } = await client.from("profiles").update({ status: "verified" }).eq("id", id);
    expect(error).not.toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", id).single();
    expect(data?.status).toBe("draft");
  });
  it("the service role can still change status (admin / test path)", async () => {
    const { error } = await admin().from("profiles").update({ status: "pending_review" }).eq("id", memberId);
    expect(error).toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", memberId).single();
    expect(data?.status).toBe("pending_review");
  });
});

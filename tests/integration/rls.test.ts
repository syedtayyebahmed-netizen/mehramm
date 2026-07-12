import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let ownerId: string, ownerClient: any, otherClient: any, reviewerId: string, reviewerClient: any;

beforeAll(async () => {
  const owner = await makeUser("rls-owner@example.com"); ownerId = owner.id; ownerClient = owner.client;
  const other = await makeUser("rls-other@example.com"); otherClient = other.client;
  const rev = await makeUser("rls-reviewer@example.com"); reviewerId = rev.id; reviewerClient = rev.client;
  const a = admin();
  await a.from("user_roles").insert({ user_id: reviewerId, role: "reviewer" });
  // Make owner a verified profile.
  await a.from("profiles").update({ full_name: "Sana Zaidi", date_of_birth: "1996-04-12", gender: "female", marital_status: "never_married", city: "Lahore", status: "verified" }).eq("id", ownerId);
});
afterAll(() => cleanup("rls-"));

describe("RLS", () => {
  it("a non-owner member cannot read another member's base profile row", async () => {
    const { data } = await otherClient.from("profiles").select("full_name").eq("id", ownerId);
    expect(data).toEqual([]);
  });
  it("a reviewer can read any base profile row", async () => {
    const { data } = await reviewerClient.from("profiles").select("full_name").eq("id", ownerId).single();
    expect(data?.full_name).toBe("Sana Zaidi");
  });
  it("the masked view exposes only masked name + age + city to another member", async () => {
    const { data } = await otherClient.from("public_profiles").select("*").eq("id", ownerId).single();
    expect(data?.masked_name).toBe("S. Zaidi");
    expect(data?.age).toBeGreaterThan(18);
    expect(data).not.toHaveProperty("full_name");
    expect(data).not.toHaveProperty("date_of_birth");
  });
  it("an unverified profile never appears in the masked view", async () => {
    const a = admin();
    await a.from("profiles").update({ status: "pending_review" }).eq("id", ownerId);
    const { data } = await otherClient.from("public_profiles").select("id").eq("id", ownerId);
    expect(data).toEqual([]);
    await a.from("profiles").update({ status: "verified" }).eq("id", ownerId); // restore
  });
});

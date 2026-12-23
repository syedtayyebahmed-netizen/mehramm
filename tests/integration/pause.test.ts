import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let a: Awaited<ReturnType<typeof makeUser>>;
let b: Awaited<ReturnType<typeof makeUser>>;

beforeAll(async () => {
  await cleanup("pz-");
  a = await makeUser("pz-a@example.com");
  b = await makeUser("pz-b@example.com");
  await admin()
    .from("profiles")
    .update({ full_name: "Sana Zaidi", date_of_birth: "1996-04-12", gender: "female", marital_status: "never_married", city: "Lahore", status: "verified" })
    .eq("id", a.id);
  await admin().from("profiles").update({ status: "verified" }).eq("id", b.id);
});
afterAll(() => cleanup("pz-"));

describe("pause", () => {
  it("paused profile leaves public_profiles and returns when unpaused", async () => {
    const before = await b.client.from("public_profiles").select("id").eq("id", a.id);
    expect(before.data).toHaveLength(1);

    const pause = await a.client.from("profiles").update({ is_paused: true }).eq("id", a.id);
    expect(pause.error).toBeNull();
    const hidden = await b.client.from("public_profiles").select("id").eq("id", a.id);
    expect(hidden.data ?? []).toEqual([]);

    const resume = await a.client.from("profiles").update({ is_paused: false }).eq("id", a.id);
    expect(resume.error).toBeNull();
    const back = await b.client.from("public_profiles").select("id").eq("id", a.id);
    expect(back.data).toHaveLength(1);
  });

  it("member cannot pause someone else", async () => {
    await b.client.from("profiles").update({ is_paused: true }).eq("id", a.id);
    const { data } = await admin().from("profiles").select("is_paused").eq("id", a.id).single();
    expect(data?.is_paused).toBe(false);
  });
});

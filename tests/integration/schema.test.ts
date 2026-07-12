import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("schema-"));

describe("core schema", () => {
  it("auto-creates a draft profile and member role on signup", async () => {
    const { id } = await makeUser("schema-a@example.com");
    const a = admin();
    const { data: profile } = await a.from("profiles").select("status").eq("id", id).single();
    expect(profile?.status).toBe("draft");
    const { data: roles } = await a.from("user_roles").select("role").eq("user_id", id);
    expect(roles?.map((r) => r.role)).toContain("member");
  });
});

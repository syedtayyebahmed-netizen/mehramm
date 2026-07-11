import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";
import { hashCnic } from "@/lib/cnic";

afterAll(() => cleanup("cs-"));

describe("cnic uniqueness", () => {
  it("rejects a second row with the same cnic_number_hash", async () => {
    const u1 = await makeUser("cs-1@example.com");
    const u2 = await makeUser("cs-2@example.com");
    const a = admin();
    const hash = hashCnic("3520212345671", "test-secret");
    const first = await a.from("cnic_documents").insert({ profile_id: u1.id, front_path: `${u1.id}/front`, back_path: `${u1.id}/back`, cnic_number_hash: hash, consent_at: new Date().toISOString() });
    expect(first.error).toBeNull();
    const second = await a.from("cnic_documents").insert({ profile_id: u2.id, front_path: `${u2.id}/front`, back_path: `${u2.id}/back`, cnic_number_hash: hash, consent_at: new Date().toISOString() });
    expect(second.error?.code).toBe("23505"); // unique_violation
  });
});

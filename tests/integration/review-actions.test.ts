import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

let reviewerClient: any, applicantId: string;

beforeAll(async () => {
  const rev = await makeUser("ra-reviewer@example.com");
  reviewerClient = rev.client;
  await admin().from("user_roles").insert({ user_id: rev.id, role: "reviewer" });
  const applicant = await makeUser("ra-applicant@example.com");
  applicantId = applicant.id;
  await admin().from("profiles").update({ full_name: "Test Applicant", status: "pending_review" }).eq("id", applicantId);
});
afterAll(() => cleanup("ra-"));

describe("reviewer decision", () => {
  it("a reviewer can insert a verification_reviews row", async () => {
    const { error } = await reviewerClient.from("verification_reviews").insert({ profile_id: applicantId, reviewer_id: (await reviewerClient.auth.getUser()).data.user.id, decision: "approved", note: "looks good" });
    expect(error).toBeNull();
  });
  it("a reviewer can set the applicant profile to verified", async () => {
    const { error } = await reviewerClient.from("profiles").update({ status: "verified" }).eq("id", applicantId);
    expect(error).toBeNull();
    const { data } = await admin().from("profiles").select("status").eq("id", applicantId).single();
    expect(data?.status).toBe("verified");
  });
});

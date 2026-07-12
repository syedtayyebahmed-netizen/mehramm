import { describe, it, expect } from "vitest";
import { destinationForStatus } from "@/lib/auth-routing";

describe("destinationForStatus", () => {
  it("sends verified users into the app (search)", () => {
    expect(destinationForStatus("verified")).toBe("/search");
  });
  it("sends pending_review users to the pending screen", () => {
    expect(destinationForStatus("pending_review")).toBe("/pending");
  });
  it("sends rejected users to the pending screen (to re-upload)", () => {
    expect(destinationForStatus("rejected")).toBe("/pending");
  });
  it("sends draft users to onboarding", () => {
    expect(destinationForStatus("draft")).toBe("/onboarding/account-type");
  });
  it("defaults a missing/unknown status to onboarding", () => {
    expect(destinationForStatus(null)).toBe("/onboarding/account-type");
    expect(destinationForStatus(undefined)).toBe("/onboarding/account-type");
  });
});

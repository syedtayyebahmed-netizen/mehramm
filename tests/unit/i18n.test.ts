import { describe, it, expect } from "vitest";
import { t } from "@/lib/i18n";

describe("t", () => {
  it("returns the string for a known key", () => {
    expect(t("welcome.title")).toBe("Mehramm");
  });
  it("returns the key itself for an unknown key", () => {
    expect(t("does.not.exist")).toBe("does.not.exist");
  });
  it("uses the approved photo/privacy copy", () => {
    expect(t("profile.protected")).toBe("Photo hidden \u00b7 shared only when you both agree");
    expect(t("profile.privacyNote")).toBe(
      "Full name and contact details are shared only after both sides accept a contact request. Photos need a separate request that both sides accept.",
    );
  });
});

import { describe, it, expect } from "vitest";
import { t } from "@/lib/i18n";

describe("t", () => {
  it("returns the string for a known key", () => {
    expect(t("welcome.title")).toBe("Mehramm");
  });
  it("returns the key itself for an unknown key", () => {
    expect(t("does.not.exist")).toBe("does.not.exist");
  });
});

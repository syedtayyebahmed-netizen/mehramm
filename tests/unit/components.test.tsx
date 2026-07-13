import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { VerifiedBadge } from "@/components/verified-badge";
import { ProfileCard } from "@/components/profile-card";
import { BottomNav } from "@/components/bottom-nav";

describe("VerifiedBadge", () => {
  it("renders the Verified label", () => {
    render(<VerifiedBadge />);
    expect(screen.getByText("Verified")).toBeDefined();
  });
});

describe("ProfileCard", () => {
  it("shows masked name + age and links to the profile detail", () => {
    render(<ProfileCard id="abc" masked_name="S. Zaidi" age={29} city="Lahore" gender="female" />);
    expect(screen.getByText(/S\. Zaidi/)).toBeDefined();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/profile/abc");
  });
});

describe("BottomNav", () => {
  it("links Home to /home, Search to /search, Profile to /me; leaves shortlist/alerts non-links", () => {
    render(<BottomNav active="home" />);
    const hrefs = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/home");
    expect(hrefs).toContain("/search");
    expect(hrefs).toContain("/me");
    expect(hrefs).not.toContain("/shortlist");
    expect(hrefs).not.toContain("/notifications");
  });
});

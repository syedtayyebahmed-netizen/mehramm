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
  it("links Search to /search and renders Home as a non-link", () => {
    render(<BottomNav active="search" />);
    const links = screen.getAllByRole("link");
    expect(links.some((l) => l.getAttribute("href") === "/search")).toBe(true);
    // Home has no destination in Phase 1 → not a link
    expect(links.some((l) => l.getAttribute("href") === "/home")).toBe(false);
  });
});

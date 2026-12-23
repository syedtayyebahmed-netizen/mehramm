import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { VerifiedBadge } from "@/components/verified-badge";
import { ProfileCard } from "@/components/profile-card";
import { BottomNav } from "@/components/bottom-nav";
import { StatTiles } from "@/components/stat-tiles";

vi.mock("@/app/(app)/actions", () => ({ setShortlisted: vi.fn() }));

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

  for (const variant of ["row", "feature"] as const) {
    it(`${variant} links to the profile and keeps the shortlist button outside the link`, () => {
      render(<ProfileCard id="abc" masked_name="S. Zaidi" age={29} city="Lahore" gender="female" variant={variant} />);
      expect(screen.getByRole("link").getAttribute("href")).toBe("/profile/abc");
      const link = screen.getByRole("link");
      expect(within(link).queryByRole("button")).toBeNull();
      expect(screen.getByRole("button")).toBeDefined();
    });
  }

  it("truncates long names", () => {
    render(<ProfileCard id="abc" masked_name="S. Hassan-Raza-Naqvi" age={29} city="Lahore" gender="female" />);
    expect(screen.getByText(/Hassan-Raza-Naqvi/).className).toContain("truncate");
  });

  it("row omits null tags and null age", () => {
    render(<ProfileCard id="abc" masked_name="S. Zaidi" age={null} city={null} gender={null} sect={null} sub_lineage={null} />);
    expect(screen.queryByText("null")).toBeNull();
    expect(screen.queryByText(/null/)).toBeNull();
    expect(screen.queryByText(/yrs/)).toBeNull();
  });
});

describe("BottomNav", () => {
  it("links Home to /home, Search to /search, Shortlist to /shortlist, Profile to /me; leaves alerts a non-link", () => {
    render(<BottomNav active="home" />);
    const hrefs = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/home");
    expect(hrefs).toContain("/search");
    expect(hrefs).toContain("/me");
    expect(hrefs).toContain("/shortlist");
    expect(hrefs).not.toContain("/notifications");
  });

  it("has no notification dot", () => {
    const { container } = render(<BottomNav active="home" />);
    expect(container.querySelector("[data-dot]")).toBeNull();
  });
});

describe("StatTiles", () => {
  it("renders zero", () => {
    render(
      <StatTiles
        big={{ label: "New matches", value: 0 }}
        small={[
          { label: "Shortlisted you", value: 0, icon: "heart", tone: "rose" },
          { label: "In your shortlist", value: 0, icon: "bookmark", tone: "white" },
        ]}
      />,
    );
    expect(screen.getAllByText("0").length).toBe(3);
  });
});

describe("ProfileCard feature", () => {
  it("omits null sub-line parts", () => {
    render(<ProfileCard id="abc" masked_name="S. Zaidi" age={29} city={null} gender={null} variant="feature" profession={null} sect={null} sub_lineage={null} />);
    expect(screen.queryByText(/null/)).toBeNull();
  });
});

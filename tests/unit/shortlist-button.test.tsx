import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

const setShortlisted = vi.fn().mockResolvedValue({ ok: true });
vi.mock("@/app/(app)/actions", () => ({ setShortlisted: (...a: unknown[]) => setShortlisted(...a) }));

import { ShortlistButton } from "@/components/shortlist-button";

describe("ShortlistButton", () => {
  it("reflects isSaved via aria-pressed", () => {
    const { unmount } = render(<ShortlistButton profileId="p1" isSaved={true} />);
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("true");
    unmount();
    render(<ShortlistButton profileId="p1" isSaved={false} />);
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("false");
  });

  it("calls setShortlisted with (id, !isSaved) on click", async () => {
    render(<ShortlistButton profileId="p1" isSaved={false} />);
    fireEvent.click(screen.getByRole("button"));
    await vi.waitFor(() => expect(setShortlisted).toHaveBeenCalledWith("p1", true));
  });
});

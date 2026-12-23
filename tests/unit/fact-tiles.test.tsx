import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FactTiles } from "@/components/fact-tiles";

describe("FactTiles", () => {
  it("skips null facts", () => {
    render(<FactTiles sect="Shia" sub_lineage={null} education={null} profession="Doctor" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("null")).toBeNull();
    expect(screen.getByText("Shia")).toBeDefined();
    expect(screen.getByText("Doctor")).toBeDefined();
  });

  it("skips empty strings and renders nothing when all are null", () => {
    const { container } = render(<FactTiles sect="" sub_lineage={null} education={null} profession={null} />);
    expect(container.firstChild).toBeNull();
  });
});

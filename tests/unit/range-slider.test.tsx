import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { RangeSlider } from "@/components/ui/range-slider"

function setup() {
  render(<RangeSlider minName="pref_age_min" maxName="pref_age_max" min={18} max={60} defaultValue={[25, 35]} />)
  const sliders = screen.getAllByRole("slider") as HTMLInputElement[]
  return {
    lo: sliders.find((s) => s.name === "pref_age_min")!,
    hi: sliders.find((s) => s.name === "pref_age_max")!,
  }
}

describe("RangeSlider", () => {
  it("renders two named sliders with the default values and a readout", () => {
    const { lo, hi } = setup()
    expect(screen.getAllByRole("slider")).toHaveLength(2)
    expect(lo.value).toBe("25")
    expect(hi.value).toBe("35")
    expect(screen.getByText("25 – 35")).toBeTruthy()
  })

  it("clamps the low thumb so it never passes the high thumb", () => {
    const { lo, hi } = setup()
    fireEvent.change(lo, { target: { value: "40" } })
    expect(lo.value).toBe("35")
    expect(hi.value).toBe("35")
  })

  it("clamps the high thumb so it never passes the low thumb", () => {
    const { lo, hi } = setup()
    fireEvent.change(hi, { target: { value: "20" } })
    expect(hi.value).toBe("25")
    expect(lo.value).toBe("25")
  })

  it("gives each slider an accessible name", () => {
    const { lo, hi } = setup()
    expect(lo.getAttribute("aria-label")).toBeTruthy()
    expect(hi.getAttribute("aria-label")).toBeTruthy()
    expect(lo.getAttribute("aria-label")).not.toBe(hi.getAttribute("aria-label"))
  })
})

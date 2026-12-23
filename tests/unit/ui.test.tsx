import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Segmented } from "@/components/ui/segmented"
import { ChipGroup } from "@/components/ui/chip-group"
import { Field } from "@/components/ui/field"
import { Headline } from "@/components/ui/headline"
import { StepHeader } from "@/components/step-header"

describe("ui primitives", () => {
  it("Segmented exposes radios", () => {
    render(
      <Segmented
        name="gender"
        defaultValue="male"
        options={[
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
        ]}
      />
    )
    const radios = screen.getAllByRole("radio") as HTMLInputElement[]
    expect(radios).toHaveLength(2)
    radios.forEach((r) => expect(r.name).toBe("gender"))
    expect(radios.find((r) => r.value === "male")!.checked).toBe(true)
    expect(radios.find((r) => r.value === "female")!.checked).toBe(false)
  })

  it("ChipGroup single uses radios, multiple uses checkboxes", () => {
    const options = [
      { value: "lahore", label: "Lahore" },
      { value: "karachi", label: "Karachi" },
      { value: "multan", label: "Multan" },
    ]
    const { unmount } = render(<ChipGroup name="c" options={options} defaultValue="lahore" />)
    expect(screen.getAllByRole("radio")).toHaveLength(3)
    unmount()
    render(<ChipGroup name="c" options={options} multiple defaultValue={["lahore", "karachi"]} />)
    const boxes = screen.getAllByRole("checkbox") as HTMLInputElement[]
    expect(boxes.filter((b) => b.checked)).toHaveLength(2)
  })

  it("Field links label to control", () => {
    render(
      <Field label="Full name" htmlFor="full_name">
        <input id="full_name" />
      </Field>
    )
    expect(screen.getByLabelText("Full name").tagName).toBe("INPUT")
  })

  it("StepHeader shows step text", () => {
    const { unmount } = render(<StepHeader step={2} backHref="/x" />)
    expect(screen.getByText("Step 2 of 4")).toBeDefined()
    unmount()
    render(<StepHeader step={0} backHref="/x" />)
    expect(screen.getByText("Getting started")).toBeDefined()
  })

  it("Headline renders emphasis in em", () => {
    const { container } = render(<Headline emphasis="back.">Welcome</Headline>)
    expect(container.querySelector("em")?.textContent).toBe("back.")
  })
})

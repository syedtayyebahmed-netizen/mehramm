export function ChipGroup({
  name,
  options,
  defaultValue,
  multiple,
}: {
  name: string
  options: { value: string; label: string }[]
  defaultValue?: string | string[]
  multiple?: boolean
}) {
  const selected = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : []
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const id = `${name}-${o.value}`
        return (
          <div key={o.value} className="relative">
            <input
              type={multiple ? "checkbox" : "radio"}
              id={id}
              name={name}
              value={o.value}
              defaultChecked={selected.includes(o.value)}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-surface px-[13px] py-2 text-[12.5px] whitespace-nowrap text-body shadow-[inset_0_0_0_1px_var(--color-line)] peer-checked:bg-ink peer-checked:text-white peer-checked:shadow-none peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2"
            >
              {o.label}
            </label>
          </div>
        )
      })}
    </div>
  )
}

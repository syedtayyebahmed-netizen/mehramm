export function Segmented({
  name,
  options,
  defaultValue,
  required,
}: {
  name: string
  options: { value: string; label: string }[]
  defaultValue?: string
  required?: boolean
}) {
  return (
    <div className="flex rounded-full bg-track p-1">
      {options.map((o) => {
        const id = `${name}-${o.value}`
        return (
          <div key={o.value} className="relative flex-1">
            <input
              type="radio"
              id={id}
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              required={required}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className="flex h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full text-[13.5px] font-medium text-subtle peer-checked:bg-surface peer-checked:text-ink peer-checked:shadow-[0_2px_8px_#0000000f] peer-focus-visible:ring-2 peer-focus-visible:ring-ink"
            >
              {o.label}
            </label>
          </div>
        )
      })}
    </div>
  )
}

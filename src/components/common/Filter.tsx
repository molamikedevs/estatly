import type { SelectOption } from "@/types/global"
import { useSearchParams } from "react-router-dom"

interface FilterProps {
  filterField: string
  options: SelectOption[]
}

export default function Filter({ filterField, options }: FilterProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentFilter = searchParams.get(filterField) || options[0].value

  function handleClick(value: string) {
    if (value === currentFilter) return
    const next = new URLSearchParams(searchParams)
    next.set(filterField, value)
    if (next.get("page")) next.set("page", "1")
    setSearchParams(next)
  }

  return (
    <div role="group" className="flex gap-5 sm:gap-6">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === currentFilter}
          onClick={() => handleClick(option.value)}
          className="tab"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

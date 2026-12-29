import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { SelectOption } from "@/types/global"
import { useSearchParams } from "react-router-dom"

export default function SortBy({ options }: { options: SelectOption[] }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const sortBy = searchParams.get("sortBy") || options[0].value

  function handleChange(value: string) {
    const next = new URLSearchParams(searchParams)
    next.set("sortBy", value)
    // A new order starts from the first page, same as Filter
    if (next.get("page")) next.set("page", "1")
    setSearchParams(next)
  }

  return (
    <Select value={sortBy} onValueChange={handleChange}>
      <SelectTrigger aria-label="Sort by" className="h-10 w-[180px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

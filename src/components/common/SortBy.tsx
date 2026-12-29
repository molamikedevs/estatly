import { useSearchParams } from "react-router-dom"
import SortBySelect from "./SortbySelect"

interface SortOption {
  value: string
  label: string
}

export default function SortBy({ options }: { options: SortOption[] }) {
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
    <SortBySelect options={options} value={sortBy} onChange={handleChange} />
  )
}

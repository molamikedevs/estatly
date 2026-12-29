import { Input } from "@/components/ui/input"
import { SEARCH_DEBOUNCE_MS } from "@/lib/constants"
import { Search } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"

const PLACEHOLDER = "Search by property title or city"

export default function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlSearch = searchParams.get("search") ?? ""

  // The URL is the real state. draft only holds text that is still being
  // typed; it is null the rest of the time, so the box shows the URL and
  // "Clear filters" and the Back button both work.
  const [draft, setDraft] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  // The URL has caught up with the typing, so the draft is finished
  if (draft !== null && draft === urlSearch) setDraft(null)

  // Leaving the page cancels a search that is still waiting
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function applySearch(text: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (text) next.set("search", text)
        else next.delete("search")
        next.set("page", "1")
        return next
      },
      { replace: true }
    )
  }

  // Debounce: wait until the typing stops, then search once
  function handleChange(text: string) {
    setDraft(text)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(
      () => applySearch(text),
      SEARCH_DEBOUNCE_MS
    )
  }

  return (
    <div className="relative w-full max-w-md">
      <Search className="icon-class" />
      <Input
        type="search"
        value={draft ?? urlSearch}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={PLACEHOLDER}
        aria-label={PLACEHOLDER}
        enterKeyHint="search"
        className="h-10 bg-muted/50 pl-9"
      />
    </div>
  )
}

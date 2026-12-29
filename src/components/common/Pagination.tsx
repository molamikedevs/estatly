import { Button } from "@/components/ui/button"
import { PAGE_SIZE } from "@/lib/constants"
import { useSearchParams } from "react-router-dom"

export default function Pagination({ count }: { count: number }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const pageCount = Math.ceil(count / PAGE_SIZE)
  const currentPage = Math.min(
    Math.max(Number(searchParams.get("page")) || 1, 1),
    Math.max(pageCount, 1)
  )

  if (pageCount <= 1) return null

  function goToPage(page: number) {
    const next = new URLSearchParams(searchParams)
    next.set("page", String(page))
    setSearchParams(next)
  }

  const from = (currentPage - 1) * PAGE_SIZE + 1
  const to = Math.min(currentPage * PAGE_SIZE, count)

  return (
    <nav
      aria-label="Pages"
      className="flex items-center justify-between border-t pt-3"
    >
      <p>
        {from} to {to} of {count}
      </p>
      <div className="flex gap-6">
        <Button
          variant="link"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-0"
        >
          Previous
        </Button>
        <Button
          variant="link"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === pageCount}
          className="px-0"
        >
          Next
        </Button>
      </div>
    </nav>
  )
}

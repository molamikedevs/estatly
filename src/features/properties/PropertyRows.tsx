import type { ReactNode } from "react"

// One page is 8 homes in three rows. Each row has its own column widths,
// like the pages of a printed brochure
const ROWS = [
  { from: 0, to: 3, columns: "lg:grid-cols-[1.7fr_1fr_1fr]" },
  { from: 3, to: 6, columns: "lg:grid-cols-[1fr_1fr_1.7fr]" },
  { from: 6, to: 8, columns: "lg:grid-cols-[1fr_1.35fr]" },
]

export default function PropertyRows({ children }: { children: ReactNode[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:block lg:space-y-10">
      {ROWS.map(({ from, to, columns }) => (
        // Below lg, "contents" removes the row, so all cards share one grid
        <div key={from} className={`contents gap-6 lg:grid ${columns}`}>
          {children.slice(from, to)}
        </div>
      ))}
    </div>
  )
}

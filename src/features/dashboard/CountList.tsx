interface CountListProps {
  title: string
  rows: { status: string; label: string }[]
  counts: Record<string, number>
}

// "Published 14, Sold 2...". Every status shows, also when it is 0
export default function CountList({ title, rows, counts }: CountListProps) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <dl className="mt-2">
        {rows.map(({ status, label }) => (
          <div key={status} className="flex justify-between border-t py-2.5">
            <dt>{label}</dt>
            <dd className="font-medium">{counts[status] ?? 0}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

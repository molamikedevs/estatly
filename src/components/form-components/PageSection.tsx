import type { ReactNode } from "react"

// One part of Settings or Profile: the words on the left, the fields on the right
export default function PageSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="grid gap-x-16 gap-y-5 border-t py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-10">
      <div>
        <h2 className="text-2xl">{title}</h2>
        <p className="mt-1.5 max-w-sm text-muted-foreground">{description}</p>
      </div>
      <div className="min-w-0 space-y-6">{children}</div>
    </section>
  )
}

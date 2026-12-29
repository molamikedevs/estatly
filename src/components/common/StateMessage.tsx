import type { ReactNode } from "react"

interface StateMessageProps {
  title: string
  message: string
  action?: ReactNode
}

export default function StateMessage({
  title,
  message,
  action,
}: StateMessageProps) {
  return (
    <div className="border-t py-12">
      <p className="font-heading text-[28px] leading-tight">{title}</p>
      <p className="mt-1 max-w-md text-muted-foreground">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

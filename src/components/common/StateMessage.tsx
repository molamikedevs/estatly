import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface StateMessageProps {
  title: string
  message: string
  action?: ReactNode
  compact?: boolean
}

export default function StateMessage({
  title,
  message,
  action,
  compact,
}: StateMessageProps) {
  return (
    // compact: inside a list. Otherwise it is the whole page
    <div className={compact ? "py-4" : "border-t py-12"}>
      <p className={cn("font-heading", compact ? "text-xl" : "text-[28px]")}>
        {title}
      </p>
      <p className="mt-1 max-w-md text-muted-foreground">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

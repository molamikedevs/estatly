import { Button } from "@/components/ui/button"
import type { EmptyState } from "@/lib/states"
import { Link } from "react-router-dom"
import StateMessage from "./StateMessage"

export default function EmptyMessage({
  empty,
  compact = false,
}: {
  empty: EmptyState
  compact?: boolean
}) {
  return (
    <StateMessage
      title={empty.title}
      message={empty.message}
      compact={compact}
      action={
        empty.button && (
          <Button asChild variant="outline">
            <Link to={empty.button.href}>{empty.button.text}</Link>
          </Button>
        )
      }
    />
  )
}

import { Button } from "@/components/ui/button"
import { getErrorMessage } from "@/lib/errors"
import { DEFAULT_ERROR } from "@/lib/states"
import StateMessage from "./StateMessage"

export default function ErrorMessage({
  error,
  onRetry,
  compact = false,
}: {
  error: unknown
  onRetry?: () => void
  compact?: boolean
}) {
  return (
    <div role="alert">
      <StateMessage
        title={getErrorMessage(error)}
        message={DEFAULT_ERROR.message}
        compact={compact}
        action={
          onRetry && (
            <Button variant="outline" onClick={onRetry}>
              Try again
            </Button>
          )
        }
      />
    </div>
  )
}

import SpinnerMini from "@/components/common/SpinnerMini"
import { Button } from "@/components/ui/button"

interface FormFooterProps {
  canSave: boolean
  isSubmitting: boolean
  onCancel: () => void
  submitLabel?: string
  submittingLabel?: string
}

export function FormFooter({
  canSave,
  isSubmitting,
  onCancel,
  submitLabel = "Save changes",
  submittingLabel = "Saving…",
}: FormFooterProps) {
  return (
    <div className="flex items-center justify-end gap-2 border-t px-6 py-4">
      <Button
        type="button"
        variant="ghost"
        onClick={onCancel}
        disabled={isSubmitting}
      >
        Cancel
      </Button>

      <Button type="submit" disabled={!canSave} className="min-w-[120px] gap-2">
        {isSubmitting ? (
          <>
            <SpinnerMini />
            {submittingLabel}
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </div>
  )
}

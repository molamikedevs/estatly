import PageAction from "@/components/layout/PageAction"
import { Button } from "@/components/ui/button"
import { useState, type ReactNode } from "react"
import FormSheet from "../form-components/FormSheet"

type CreateButtonSize = "sm" | "md" | "lg"

interface CreateButtonProps {
  label: string
  title: string
  description?: string
  size?: CreateButtonSize
  children: (onClose: () => void) => ReactNode
}

/**
 * The page's main button (in the top menu) paired with a FormSheet. Owns the
 * open/close state, so callers only describe what the sheet contains.
 */
export default function CreateButton({
  label,
  title,
  description,
  size,
  children,
}: CreateButtonProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <PageAction>
        {/* A link on phones, a button when there is room */}
        <Button
          onClick={() => setOpen(true)}
          className="max-lg:bg-transparent max-lg:px-0 max-lg:text-link"
        >
          {label}
        </Button>
      </PageAction>

      <FormSheet
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        size={size}
      >
        {children(close)}
      </FormSheet>
    </>
  )
}

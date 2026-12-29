import type { FieldLabelTextProps } from "@/types/global"

// Optional fields say so. All the others are needed
export default function FieldLabelText({
  children,
  optional,
}: FieldLabelTextProps) {
  return (
    <>
      {children}
      {optional && <span>(optional)</span>}
    </>
  )
}

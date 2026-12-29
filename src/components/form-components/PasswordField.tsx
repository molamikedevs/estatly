import { Input } from "@/components/ui/input"
import type { PasswordFieldProps } from "@/types/global"
import { useState } from "react"
import type { FieldValues } from "react-hook-form"
import ControlledField from "./ControlledField"
import PasswordToggle from "./PasswordToggle"

export default function PasswordField<T extends FieldValues>({
  placeholder,
  autoComplete = "new-password",
  ...fieldProps
}: PasswordFieldProps<T>) {
  const [visible, setVisible] = useState(false)

  return (
    <ControlledField {...fieldProps}>
      {(field, fieldState) => (
        <div className="relative">
          <Input
            {...field}
            id={fieldProps.id}
            type={visible ? "text" : "password"}
            placeholder={placeholder}
            autoComplete={autoComplete}
            className="pr-16"
            aria-invalid={fieldState.invalid}
          />
          <PasswordToggle
            visible={visible}
            onToggle={() => setVisible((v) => !v)}
          />
        </div>
      )}
    </ControlledField>
  )
}

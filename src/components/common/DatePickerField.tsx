import { Field, FieldError, FieldLabel } from "@/components/ui/field"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { DUBAI, inDubai } from "@/lib/helpers"
import { cn } from "@/lib/utils"
import { TZDate } from "@date-fns/tz"
import { startOfToday } from "date-fns"
import { useState } from "react"
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import FieldLabelText from "../form-components/FieldLabelText"

interface DatePickerFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  id: string
  label: string
  required?: boolean
  optional?: boolean
}

/* ── value <-> Date helpers ───────────────────────────── */

// The value is a real moment, so read it on Dubai's clock.
// TZDate is a Date whose getHours, setHours and so on use that time zone.
function parseValue(value: string): Date | undefined {
  if (!value) return undefined
  const d = new TZDate(value, DUBAI)
  return isNaN(d.getTime()) ? undefined : d
}

// "Sat, Oct 31 at 12:00", with the year only when it is not this year
function formatDisplay(date: Date) {
  const sameYear = date.getFullYear() === new Date().getFullYear()

  const datePart = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: sameYear ? undefined : "numeric",
  })

  const timePart = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  return `${datePart} at ${timePart}`
}

function toTimeInput(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export default function DatePickerField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  required,
  optional,
}: DatePickerFieldProps<T>) {
  const [open, setOpen] = useState(false)

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const selected = parseValue(field.value)

        // Apply a time string to the selected date (or today), Dubai time
        function applyTime(time: string) {
          const base = new TZDate(selected ?? new Date(), DUBAI)
          const [h, m] = time.split(":").map(Number)
          base.setHours(h || 0, m || 0, 0, 0)
          field.onChange(new Date(base).toISOString())
        }

        function handleSelectDate(date: Date | undefined) {
          if (!date) {
            field.onChange("")
            return
          }
          // Keep the chosen time when only the date changes
          if (selected) {
            date.setHours(selected.getHours(), selected.getMinutes(), 0, 0)
          }
          field.onChange(new Date(date).toISOString())
        }

        // Closing the picker counts as leaving the field, so errors can show
        function handleOpenChange(next: boolean) {
          setOpen(next)
          if (!next) field.onBlur()
        }

        return (
          <Field data-invalid={fieldState.invalid} className="min-w-0">
            <FieldLabel htmlFor={id}>
              <FieldLabelText required={required} optional={optional}>
                {label}
              </FieldLabelText>
            </FieldLabel>

            <Popover open={open} onOpenChange={handleOpenChange}>
              <PopoverTrigger asChild>
                <Button
                  id={id}
                  type="button"
                  variant="outline"
                  aria-invalid={fieldState.invalid}
                  className={cn(
                    "w-full min-w-0 justify-start border-0 border-b border-input px-0 font-normal hover:bg-transparent aria-expanded:bg-transparent aria-invalid:ring-0",
                    !selected && "text-muted-foreground"
                  )}
                >
                  <span className="truncate">
                    {selected ? formatDisplay(selected) : "Pick date and time"}
                  </span>
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selected}
                  timeZone={DUBAI}
                  onSelect={handleSelectDate}
                  disabled={(date) => date < startOfToday({ in: inDubai })}
                  autoFocus
                />

                <div className="border-t p-3">
                  <label
                    htmlFor={`${id}-time`}
                    className="block text-[15px] text-muted-foreground"
                  >
                    Time in Dubai
                  </label>
                  <Input
                    id={`${id}-time`}
                    type="time"
                    value={selected ? toTimeInput(selected) : ""}
                    onChange={(e) => applyTime(e.target.value)}
                  />
                </div>
              </PopoverContent>
            </Popover>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )
      }}
    />
  )
}

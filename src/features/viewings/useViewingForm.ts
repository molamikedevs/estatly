import { viewingFormSchema, type ViewingFormValues } from "@/lib/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useCreateViewing } from "./useCreateViewing"

interface UseViewingFormParams {
  propertyId?: number
  defaultDuration: ViewingFormValues["duration_minutes"]
  onClose: () => void
}

export function useViewingForm({
  propertyId,
  defaultDuration,
  onClose,
}: UseViewingFormParams) {
  const { createViewing, isPending } = useCreateViewing()

  const form = useForm<ViewingFormValues>({
    resolver: zodResolver(viewingFormSchema),
    mode: "onTouched",
    defaultValues: {
      property_id: propertyId ? String(propertyId) : "",
      client_id: "",
      scheduled_at: "",
      duration_minutes: defaultDuration,
    },
  })

  const onSubmit = form.handleSubmit((values) => {
    createViewing(values, { onSuccess: onClose })
  })

  return { form, isPending, onSubmit }
}

import DatePickerField from "@/components/common/DatePickerField"
import { FormFooter } from "@/components/form-components/FormFooter"
import SelectField from "@/components/form-components/SelectField"
import { durationOptions } from "@/lib/constants"
import type { ViewingFormValues } from "@/lib/validation"
import { useClientOptions } from "./useClientOptions"
import { usePropertyOptions } from "./usePropertyOptions"
import { useViewingForm } from "./useViewingForm"

interface ViewingFormProps {
  /** Already chosen when the form opens from a property page */
  propertyId?: number
  defaultDuration: ViewingFormValues["duration_minutes"]
  onClose: () => void
}

export default function ViewingForm({
  propertyId,
  defaultDuration,
  onClose,
}: ViewingFormProps) {
  const { form, isPending, onSubmit } = useViewingForm({
    propertyId,
    defaultDuration,
    onClose,
  })
  const { control } = form

  // Filtered on the server, shaped into options in the hooks
  const { propertyOptions, isLoading: loadingProperties } = usePropertyOptions()
  const { clientOptions, isLoading: loadingClients } = useClientOptions()

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-1 flex-col overflow-hidden"
    >
      <div className="flex-1 space-y-9 overflow-y-auto px-6 py-6">
        <section className="space-y-5">
          <h3 className="text-xl">Who and where</h3>
          <SelectField
            control={control}
            name="property_id"
            id="property_id"
            label="Property"
            placeholder={loadingProperties ? "Loading…" : "Select a property"}
            options={propertyOptions}
          />
          <SelectField
            control={control}
            name="client_id"
            id="client_id"
            label="Client"
            placeholder={loadingClients ? "Loading…" : "Select a client"}
            options={clientOptions}
          />
        </section>

        <section className="space-y-5">
          <h3 className="text-xl">When</h3>
          {/* Date gets the flexible column, duration a fixed one */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_10rem]">
            <DatePickerField
              control={control}
              name="scheduled_at"
              id="scheduled_at"
              label="Date and time"
            />
            <SelectField
              control={control}
              name="duration_minutes"
              id="duration_minutes"
              label="Duration"
              placeholder="Select duration"
              options={durationOptions}
            />
          </div>
        </section>
      </div>

      <FormFooter
        canSave={!isPending}
        isSubmitting={isPending}
        onCancel={onClose}
        submitLabel="Schedule viewing"
        submittingLabel="Scheduling…"
      />
    </form>
  )
}

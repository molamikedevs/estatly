import CreateButton from "@/components/common/CreateButton"
import { useSettings } from "@/hooks/useSettings"
import type { ViewingFormValues } from "@/lib/validation"
import ViewingForm from "./ViewingForm"

// The "Schedule viewing" button and its form: Today, Viewings and a property
export default function ScheduleViewing({
  propertyId,
}: {
  propertyId?: number
}) {
  // Read here, not in the form: it loads with the page, so the agency's
  // default length is ready when the form opens
  const { settings } = useSettings()

  return (
    <CreateButton
      label="Schedule viewing"
      title="Schedule a viewing"
      description="Pick the property, the client and a time."
    >
      {(onClose) => (
        <ViewingForm
          propertyId={propertyId}
          defaultDuration={
            String(
              settings?.default_viewing_duration ?? 30
            ) as ViewingFormValues["duration_minutes"]
          }
          onClose={onClose}
        />
      )}
    </CreateButton>
  )
}

import CreateButton from "@/components/common/CreateButton"
import ViewingForm from "./ViewingForm"

// The "Schedule viewing" button and its form: Today, Viewings and a property
export default function ScheduleViewing({
  propertyId,
}: {
  propertyId?: number
}) {
  return (
    <CreateButton
      label="Schedule viewing"
      title="Schedule a viewing"
      description="Pick the property, the client and a time."
    >
      {(onClose) => <ViewingForm propertyId={propertyId} onClose={onClose} />}
    </CreateButton>
  )
}

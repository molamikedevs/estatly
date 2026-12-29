import PropertyDetails from "@/features/properties/property-details/PropertyDetails"
import { useProperty } from "@/features/properties/useProperty"
import ScheduleViewing from "@/features/viewings/ScheduleViewing"
import { BOOKABLE_STATUSES } from "@/lib/constants"

// A feature never imports another feature, so the two meet here, in the page
export default function Property() {
  const { property } = useProperty()

  return (
    <>
      <PropertyDetails />
      {property && BOOKABLE_STATUSES.includes(property.status) && (
        <ScheduleViewing propertyId={property.id} />
      )}
    </>
  )
}

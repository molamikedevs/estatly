import CreateButton from "@/components/common/CreateButton"
import PropertyDetails from "@/features/properties/property-details/PropertyDetails"
import { useProperty } from "@/features/properties/useProperty"
import ViewingForm from "@/features/viewings/ViewingForm"
import { BOOKABLE_STATUSES } from "@/lib/constants"

// A feature never imports another feature, so the two meet here, in the page
export default function Property() {
  const { property } = useProperty()

  return (
    <>
      <PropertyDetails />

      {property && BOOKABLE_STATUSES.includes(property.status) && (
        <CreateButton
          label="Schedule viewing"
          title="Schedule a viewing"
          description="Pick the client and a time."
        >
          {(onClose) => (
            <ViewingForm propertyId={property.id} onClose={onClose} />
          )}
        </CreateButton>
      )}
    </>
  )
}

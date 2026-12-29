import EmptyMessage from "@/components/common/EmptyMessage"
import ErrorMessage from "@/components/common/ErrorMessage"
import Loader from "@/components/common/Loader"
import { EMPTY_PROPERTY } from "@/lib/states"
import type { Property } from "@/types/database"
import { Navigate } from "react-router-dom"
import PropertyForm from "./PropertyForm"
import { useProperty } from "./useProperty"
import { usePropertyPermissions } from "./usePropertyPermissions"

// Loads the listing, then shows the form with its values
export default function PropertyEdit() {
  const { property, isLoading, error, refetch } = useProperty()

  if (isLoading) return <Loader />
  if (property) return <EditOwnProperty property={property} />

  return (
    <main className="px-5 py-12 lg:px-12">
      {error ? (
        <ErrorMessage error={error} onRetry={() => refetch()} />
      ) : (
        <EmptyMessage empty={EMPTY_PROPERTY} />
      )}
    </main>
  )
}

// Someone who may not edit this listing goes back to its page
function EditOwnProperty({ property }: { property: Property }) {
  const { canEdit } = usePropertyPermissions(property)

  if (!canEdit) return <Navigate replace to={`/properties/${property.id}`} />
  return <PropertyForm property={property} />
}

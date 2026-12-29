import EmptyMessage from "@/components/common/EmptyMessage"
import ErrorMessage from "@/components/common/ErrorMessage"
import Loader from "@/components/common/Loader"
import PageTitle from "@/components/common/PageTitle"
import { useProperty } from "@/features/properties/useProperty"
import { EMPTY_PROPERTY } from "@/lib/states"
import PropertyDetailsContent from "./PropertyDetailsContent"

export default function PropertyDetails() {
  const { isLoading, property, error, refetch } = useProperty()

  if (isLoading) return <Loader fullScreen={false} />
  if (error) return <ErrorMessage error={error} onRetry={() => refetch()} />
  if (!property) return <EmptyMessage empty={EMPTY_PROPERTY} />

  return (
    <>
      <PageTitle title={property.title} />
      <PropertyDetailsContent property={property} />
    </>
  )
}

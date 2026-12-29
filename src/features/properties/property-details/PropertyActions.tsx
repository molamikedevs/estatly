import ConfirmDelete from "@/components/common/ConfirmDelete"
import { Button } from "@/components/ui/button"
import type { Property, PropertyStatus } from "@/types/database"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDeleteProperty } from "../useDeleteProperty"
import { usePropertyPermissions } from "../usePropertyPermissions"
import { useUpdatePropertyStatus } from "../useUpdatePropertyStatus"

interface Step {
  label: string
  status: PropertyStatus
}

// Waiting → published ⇄ under offer → sold or rented → published again
function getNextSteps({ status, listing_type }: Property): Step[] {
  const close: Step =
    listing_type === "rent"
      ? { label: "Mark rented", status: "rented" }
      : { label: "Mark sold", status: "sold" }

  switch (status) {
    case "pending-approval":
      return [{ label: "Approve and publish", status: "published" }]
    case "published":
      return [{ label: "Mark under offer", status: "under-offer" }, close]
    case "under-offer":
      return [close, { label: "Offer fell through", status: "published" }]
    default: // sold or rented
      return [{ label: "List it again", status: "published" }]
  }
}

export default function PropertyActions({ property }: { property: Property }) {
  const navigate = useNavigate()
  const { canEdit, canPublish, canDelete } = usePropertyPermissions(property)
  const { updateStatus, isPending } = useUpdatePropertyStatus()
  const { deleteProperty, isPending: isDeleting } = useDeleteProperty()
  const [deleteOpen, setDeleteOpen] = useState(false)

  // Agents move their own live listings. Approving one, or listing a closed
  // one again, needs a manager or admin (the database checks this too)
  const isLive =
    property.status === "published" || property.status === "under-offer"
  const steps = (isLive ? canEdit : canPublish) ? getNextSteps(property) : []

  return (
    <div className="flex flex-col gap-2.5">
      {steps.map(({ label, status }, i) => (
        <Button
          key={status}
          variant={i === 0 ? "default" : "outline"}
          disabled={isPending}
          onClick={() => updateStatus({ id: property.id, status })}
        >
          {label}
        </Button>
      ))}

      {property.status === "pending-approval" && canEdit && !canPublish && (
        <p>A manager has to approve this listing before it goes live.</p>
      )}

      {canEdit && (
        <Button asChild variant="outline">
          <Link to={`/properties/${property.id}/edit`}>Edit details</Link>
        </Button>
      )}

      {canDelete && (
        <>
          <Button variant="link" onClick={() => setDeleteOpen(true)}>
            Delete property
          </Button>
          <ConfirmDelete
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
            isPending={isDeleting}
            title="Delete this property?"
            description="Its viewings are deleted too. This can't be undone."
            onConfirm={() =>
              deleteProperty(property.id, {
                onSuccess: () => navigate("/properties"),
              })
            }
          />
        </>
      )}
    </div>
  )
}

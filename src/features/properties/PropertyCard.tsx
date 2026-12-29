import { PROPERTY_STATUS_LABELS } from "@/lib/constants"
import { formatPrice, formatSpecs } from "@/lib/helpers"
import { cn } from "@/lib/utils"
import type { Property } from "@/types/database"
import { useState } from "react"
import { Link } from "react-router-dom"

export default function PropertyCard({ property }: { property: Property }) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const { status } = property
  const isClosed = status === "sold" || status === "rented"

  return (
    <article className="min-w-0">
      <Link to={`/properties/${property.id}`} className="group block">
        {/* Phones: the photo goes from edge to edge */}
        <div className="relative h-60 bg-muted max-sm:-mx-5 lg:h-[290px]">
          {property.main_image && !photoFailed && (
            <img
              src={property.main_image}
              alt=""
              loading="lazy"
              onError={() => setPhotoFailed(true)}
              className={cn(
                "size-full object-cover",
                isClosed && "opacity-75 grayscale"
              )}
            />
          )}

          {/* Published is the normal case, so it has no label */}
          {status !== "published" && (
            <span
              className={cn(
                "absolute bottom-0 left-0 py-2 pr-4 font-medium max-sm:pl-5",
                status === "pending-approval"
                  ? "bg-primary pl-4 text-primary-foreground"
                  : "bg-background"
              )}
            >
              {PROPERTY_STATUS_LABELS[status]}
            </span>
          )}
        </div>

        <p className="mt-3 font-heading text-2xl leading-tight">
          {formatPrice(property.price, property.listing_type)}
        </p>
        <h2 className="mt-1 font-sans font-medium underline-offset-4 group-hover:underline">
          {property.title}
        </h2>
        <p className="text-muted-foreground">{formatSpecs(property)}</p>
      </Link>
    </article>
  )
}

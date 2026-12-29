import { useSettings } from "@/hooks/useSettings"
import { PROPERTY_STATUS_LABELS } from "@/lib/constants"
import {
  formatAmount,
  formatDate,
  formatPrice,
  formatSize,
  getAgentLabel,
} from "@/lib/helpers"
import type { Property } from "@/types/database"
import PropertyActions from "./PropertyActions"

export default function PropertySidebar({ property }: { property: Property }) {
  const { settings } = useSettings()
  const { agent } = property

  const facts: [label: string, value: string | number][] = [
    ["Size", formatSize(property.size_sqm)],
    ["Furnished", property.furnished ? "Yes" : "No"],
    ["Status", PROPERTY_STATUS_LABELS[property.status]],
    ["Listed", formatDate(property.created_at)],
    ["Views", property.views_count],
  ]
  // Offices and land have no bedrooms, and the year is optional
  if (property.year_built) facts.unshift(["Built", property.year_built])
  if (property.bathrooms) facts.unshift(["Bathrooms", property.bathrooms])
  if (property.bedrooms) facts.unshift(["Bedrooms", property.bedrooms])

  // The agency's part of the price, at the rate set in Settings
  if (settings) {
    const rate = settings.commission_rate
    facts.push([
      `Commission, ${rate}%`,
      formatAmount(Math.round((property.price * rate) / 100)),
    ])
  }

  return (
    <aside className="bg-muted p-5 max-lg:-mx-5 lg:p-8">
      <p className="text-muted-foreground">
        {property.listing_type === "rent" ? "Yearly rent" : "Asking price"}
      </p>
      <p className="mt-0.5 mb-5 font-heading text-[32px] leading-tight lg:text-[40px]">
        {formatPrice(property.price, property.listing_type)}
      </p>

      <dl>
        {facts.map(([label, value]) => (
          <div key={label} className="grid grid-cols-2 border-t py-2.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 border-t pt-4 pb-6">
          <div>
            <dt className="text-muted-foreground">Listed by</dt>
            <dd>{getAgentLabel(property)}</dd>
          </div>
          {agent?.email && (
            <dd>
              <a
                href={`mailto:${agent.email}?subject=${encodeURIComponent(property.title)}`}
                className="text-link"
              >
                Email {agent.full_name.split(" ")[0]}
              </a>
            </dd>
          )}
        </div>
      </dl>

      <PropertyActions property={property} />
    </aside>
  )
}

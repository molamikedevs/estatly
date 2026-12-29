import { useUser } from "@/hooks/useUser"
import { viewingStatusOptions } from "@/lib/constants"
import {
  formatDuration,
  formatViewingTime,
  getClientLabel,
} from "@/lib/helpers"
import type { Viewing } from "@/types/database"
import { Link } from "react-router-dom"
import ViewingActions from "./ViewingActions"

export default function ViewingRow({ viewing }: { viewing: Viewing }) {
  const { user } = useUser()
  const { property, agent, status } = viewing

  // Agents only see their own viewings, so their name adds nothing
  const showAgent = agent && user?.user_profile?.role !== "agent"

  // The time has passed, but nobody said what happened
  const needsUpdate =
    status === "scheduled" && new Date(viewing.scheduled_at) < new Date()

  return (
    // Phones: the photo on the left, everything else on the right
    <li className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-4 border-t py-4 lg:grid-cols-[96px_132px_minmax(0,1fr)_130px_auto] lg:items-center lg:gap-6">
      <p className="flex items-baseline gap-2 max-lg:col-start-2 lg:block">
        <span className="block font-heading text-[28px] leading-tight">
          {formatViewingTime(viewing.scheduled_at)}
        </span>
        <span className="text-muted-foreground">
          {formatDuration(viewing.duration_minutes)}
        </span>
      </p>

      <div className="h-[78px] bg-background max-lg:col-start-1 max-lg:row-span-3 max-lg:row-start-1 lg:h-[88px]">
        {property?.main_image && (
          <img
            src={property.main_image}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
        )}
      </div>

      <div>
        <Link
          to={`/properties/${viewing.property_id}`}
          className="font-medium underline-offset-4 hover:underline lg:text-[17px]"
        >
          {property?.title ?? "Property removed"}
        </Link>
        <p className="text-muted-foreground">
          {getClientLabel(viewing)}
          {showAgent && ` with ${agent.full_name}`}
        </p>
      </div>

      {/* One line on phones. On wide screens, two columns of the grid */}
      <div className="mt-1.5 flex items-center justify-between lg:contents">
        <p>
          {viewingStatusOptions.find((o) => o.value === status)?.label}
          {needsUpdate && (
            <span className="block text-brand">What happened?</span>
          )}
        </p>
        <ViewingActions viewing={viewing} />
      </div>
    </li>
  )
}

import { formatPrice, numberWord } from "@/lib/helpers"
import { cn } from "@/lib/utils"
import type { DashboardProperty } from "@/types/database"
import { Link } from "react-router-dom"

interface PendingHomesProps {
  homes: DashboardProperty[]
  listingCount: number
}

// New listings that a manager or admin has to approve
export default function PendingHomes({
  homes,
  listingCount,
}: PendingHomesProps) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-[28px] leading-tight">
          {homes.length === 0 && "Nothing is waiting for your approval"}
          {homes.length === 1 && "One home is waiting for your approval"}
          {homes.length > 1 &&
            `${numberWord(homes.length)} homes are waiting for your approval`}
        </h2>
        <Link to="/properties" className="text-link">
          See all {listingCount} listings
        </Link>
      </div>

      {homes.length > 0 && (
        <ul
          className={cn(
            "mt-5 grid grid-cols-2 gap-x-5 gap-y-7",
            homes.length < 4
              ? "lg:grid-cols-[1.5fr_1fr_1.25fr]"
              : "lg:grid-cols-[1.5fr_1fr_1.25fr_1fr]"
          )}
        >
          {homes.map((home) => (
            <li key={home.id} className="min-w-0">
              <Link to={`/properties/${home.id}`} className="group block">
                <div className="h-36 bg-muted lg:h-[190px]">
                  {home.main_image && (
                    <img
                      src={home.main_image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <h3 className="mt-2.5 text-xl leading-tight underline-offset-4 group-hover:underline">
                  {home.neighborhood ?? home.title}
                </h3>
                <p className="text-muted-foreground">
                  {formatPrice(home.price, home.listing_type)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

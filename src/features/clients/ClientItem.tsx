import Photo from "@/components/common/Photo"
import { useUser } from "@/hooks/useUser"
import { propertyTypes } from "@/lib/constants"
import { formatBudgetRange } from "@/lib/helpers"
import { cn } from "@/lib/utils"
import type { Client } from "@/types/database"
import { Link } from "react-router-dom"
import ClientActions from "./ClientActions"

// "Villa in Emirates Hills or Palm Jumeirah"
function describeWants(client: Client) {
  const type = propertyTypes.find((t) => t.value === client.preferred_type)
  const areas = client.preferred_locations?.join(" or ")
  const home = type?.label ?? "Any home"
  return areas ? `${home} in ${areas}` : home
}

// "Julia, 2 viewings". Agents only see their own clients, so no name
function describeWork(client: Client, isAgent: boolean) {
  const count = client.viewing_count
  const viewings =
    count === 0 ? "no viewings" : `${count} viewing${count === 1 ? "" : "s"}`
  const agent = client.agent?.full_name.split(" ")[0] ?? "No agent"
  return isAgent ? `With ${viewings}` : `${agent}, ${viewings}`
}

interface ClientItemProps {
  client: Client
  // From tablets up: a big photo on top. Otherwise a small one on the left
  large?: boolean
}

export default function ClientItem({ client, large }: ClientItemProps) {
  const { user } = useUser()
  const isAgent = user?.user_profile?.role === "agent"
  const home = client.latest_home

  const photoBox = cn(
    "flex h-[78px] items-center justify-center bg-muted text-center text-muted-foreground",
    large
      ? "bg-background sm:mb-3 sm:aspect-3/2 sm:h-auto"
      : "md:max-lg:mb-3 md:max-lg:w-[104px]"
  )

  return (
    <li
      className={cn(
        "grid grid-cols-[104px_minmax(0,1fr)] gap-x-4",
        // Three narrow columns on tablets, so the photo goes on top there too
        large ? "sm:block" : "md:max-lg:block"
      )}
    >
      {home ? (
        <Link
          to={`/properties/${home.id}`}
          aria-label={`Latest viewing: ${home.title}`}
          title={home.title}
          className={photoBox}
        >
          <Photo src={home.main_image} />
        </Link>
      ) : (
        <p className={photoBox}>No home yet</p>
      )}

      <div className="min-w-0">
        <h3 className="text-[21px] leading-tight">{client.full_name}</h3>
        <p className="mt-1.5">{describeWants(client)}</p>
        <p className="font-medium">
          {formatBudgetRange(client.budget_min, client.budget_max)}
        </p>
        <p className="text-muted-foreground">{describeWork(client, isAgent)}</p>

        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {client.phone && (
            <a
              href={`tel:${client.phone.replace(/\s/g, "")}`}
              aria-label={`Call ${client.full_name}`}
              className="text-link"
            >
              Call
            </a>
          )}
          <a
            href={`mailto:${client.email}`}
            aria-label={`Email ${client.full_name}`}
            className="text-link"
          >
            Email
          </a>
          <ClientActions client={client} />
        </div>
      </div>
    </li>
  )
}

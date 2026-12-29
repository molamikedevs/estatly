import Photo from "@/components/common/Photo"
import FormSheet from "@/components/form-components/FormSheet"
import { getInitials } from "@/lib/helpers"
import { cn } from "@/lib/utils"
import type { TeamMember } from "@/types/database"
import { useState } from "react"
import { Link } from "react-router-dom"
import TeamMemberEditForm from "./TeamMemberEditForm"

// "8 listings, 5 active clients, 12 viewings ahead". Zeros are left out
function describeWork(member: TeamMember) {
  const work = [
    { count: member.listings.length, one: "listing", many: "listings" },
    {
      count: member.active_client_count,
      one: "active client",
      many: "active clients",
    },
    {
      count: member.upcoming_viewing_count,
      one: "viewing ahead",
      many: "viewings ahead",
    },
  ]
  return work
    .filter(({ count }) => count > 0)
    .map(({ count, one, many }) => `${count} ${count === 1 ? one : many}`)
    .join(", ")
}

interface TeamMemberRowProps {
  member: TeamMember
  canEdit: boolean
}

export default function TeamMemberRow({ member, canEdit }: TeamMemberRowProps) {
  const [editOpen, setEditOpen] = useState(false)
  const work = describeWork(member)
  // Managers approve listings, they don't have their own
  const isAgent = member.role === "agent"

  return (
    <li
      className={cn(
        "border-t py-6 lg:py-7",
        isAgent &&
          "lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10"
      )}
    >
      <div className="flex gap-4 lg:gap-6">
        <div className="flex size-20 shrink-0 items-center justify-center bg-muted font-heading text-2xl lg:size-28">
          <Photo src={member.avatar} fallback={getInitials(member.full_name)} />
        </div>

        <div className="min-w-0">
          <h3 className="text-[23px] leading-tight">{member.full_name}</h3>
          <p>{member.specialization || "No specialization yet"}</p>
          {work && <p className="text-muted-foreground">{work}</p>}

          <div className="mt-2 flex gap-4">
            {member.phone && (
              <a
                href={`tel:${member.phone.replace(/\s/g, "")}`}
                aria-label={`Call ${member.full_name}`}
                className="text-link"
              >
                Call
              </a>
            )}
            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.full_name}`}
              className="text-link"
            >
              Email
            </a>
            {canEdit && (
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                aria-label={`Edit ${member.full_name}`}
                className="text-link"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Their three newest listings */}
      {isAgent && (
        <div className="grid grid-cols-3 gap-2 max-lg:mt-4 lg:gap-4">
          {member.listings.slice(0, 3).map((home) => (
            <Link
              key={home.id}
              to={`/properties/${home.id}`}
              aria-label={home.title}
              title={home.title}
              className="aspect-3/2 bg-muted"
            >
              <Photo src={home.main_image} />
            </Link>
          ))}
          {member.listings.length === 0 && (
            <p className="col-span-3 text-muted-foreground">No listings yet</p>
          )}
        </div>
      )}

      <FormSheet
        open={editOpen}
        onOpenChange={setEditOpen}
        title={member.full_name}
        description={`Signs in with ${member.email}`}
      >
        <TeamMemberEditForm
          member={member}
          onClose={() => setEditOpen(false)}
        />
      </FormSheet>
    </li>
  )
}

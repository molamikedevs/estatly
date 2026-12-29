import CreateButton from "@/components/common/CreateButton"
import DataRenderer from "@/components/common/DataRenderer"
import PageTitle from "@/components/common/PageTitle"
import { Skeleton } from "@/components/ui/skeleton"
import { useUser } from "@/hooks/useUser"
import { numberWord } from "@/lib/helpers"
import { EMPTY_AGENTS, EMPTY_MANAGERS } from "@/lib/states"
import type { CreatableRole, TeamMember } from "@/types/database"
import { NavLink } from "react-router-dom"
import TeamMemberCreateForm from "./TeamMemberCreateForm"
import TeamMemberRow from "./TeamMemberRow"
import { useTeam } from "./useTeam"

// The only differences between /agents and /managers
const COPY = {
  agent: { title: "Agents", one: "agent", many: "agents", empty: EMPTY_AGENTS },
  manager: {
    title: "Managers",
    one: "manager",
    many: "managers",
    empty: EMPTY_MANAGERS,
  },
}

export default function TeamMemberList({ role }: { role: CreatableRole }) {
  const { user } = useUser()
  const { team, isLoading, error, refetch } = useTeam(role)
  const { title, one, many, empty } = COPY[role]

  // Only admins manage people; managers see the agents, without "Edit"
  const isAdmin = user?.user_profile?.role === "admin"

  const active = (team ?? []).filter((member) => member.is_active)
  const inactive = (team ?? []).filter((member) => !member.is_active)

  // Agents need the full width for their listings; managers fit two in a row
  const listStyle = role === "agent" ? "" : "grid gap-x-10 md:grid-cols-2"

  const renderMember = (member: TeamMember) => (
    <TeamMemberRow key={member.user_id} member={member} canEdit={isAdmin} />
  )

  return (
    <>
      <PageTitle title={title} />

      {isAdmin && (
        <CreateButton
          label={`Add ${one}`}
          title={role === "agent" ? "Add an agent" : "Add a manager"}
          description="They sign in with the email and password you set here."
        >
          {(onClose) => <TeamMemberCreateForm role={role} onClose={onClose} />}
        </CreateButton>
      )}

      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <h1>
          {team
            ? `${numberWord(active.length)} ${active.length === 1 ? one : many} on the team`
            : title}
        </h1>

        {/* Managers are for admins only, so a manager sees no tabs */}
        {isAdmin && (
          <nav aria-label="Team" className="flex gap-6">
            <NavLink to="/agents" className="tab">
              Agents
            </NavLink>
            <NavLink to="/managers" className="tab">
              Managers
            </NavLink>
          </nav>
        )}
      </div>

      <div className="mt-6 lg:mt-9">
        <DataRenderer
          data={team}
          isLoading={isLoading}
          error={error}
          onRetry={() => refetch()}
          loading={<Skeleton className="h-96" />}
          empty={empty}
          render={() => (
            <>
              <ul className={listStyle}>{active.map(renderMember)}</ul>

              {inactive.length > 0 && (
                <section className="mt-12">
                  <h2 className="mb-4 text-[28px] leading-tight">No access</h2>
                  <ul className={listStyle}>{inactive.map(renderMember)}</ul>
                </section>
              )}
            </>
          )}
        />
      </div>
    </>
  )
}

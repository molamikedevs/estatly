import ErrorMessage from "@/components/common/ErrorMessage"
import PageTitle from "@/components/common/PageTitle"
import { CLIENT_STAGES, PROPERTY_STATUS_LABELS } from "@/lib/constants"
import CountList from "./CountList"
import DashboardSkeleton from "./DashboardSkeleton"
import NextViewings from "./NextViewings"
import PendingHomes from "./PendingHomes"
import { useDashboard } from "./useDashboard"

const LISTING_ROWS = Object.entries(PROPERTY_STATUS_LABELS).map(
  ([status, label]) => ({ status, label })
)

export default function DashboardLayout() {
  const { dashboard, isLoading, error, refetch, role } = useDashboard()
  const isAgent = role === "agent"

  return (
    <>
      <PageTitle title="Today" />

      {isLoading && <DashboardSkeleton />}
      {error && <ErrorMessage error={error} onRetry={() => refetch()} />}

      {dashboard && (
        <div className="space-y-10 lg:space-y-13">
          <NextViewings viewings={dashboard.upcoming} isAgent={isAgent} />

          {/* Agents can't approve listings, so they don't get this part */}
          {!isAgent && (
            <PendingHomes
              homes={dashboard.pending}
              listingCount={dashboard.listingCount}
            />
          )}

          <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
            <CountList
              title={isAgent ? "Your listings" : "Listings"}
              rows={LISTING_ROWS}
              counts={dashboard.listingsByStatus}
            />
            <CountList
              title={isAgent ? "Your clients" : "Clients"}
              rows={CLIENT_STAGES}
              counts={dashboard.clientsByStatus}
            />
          </div>
        </div>
      )}
    </>
  )
}

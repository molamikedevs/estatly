import { toRequestError } from "@/lib/errors"
import { countByStatus } from "@/lib/helpers"
import { supabase } from "@/lib/supabase"
import type {
  DashboardData,
  DashboardProperty,
  DashboardViewing,
  UserRole,
} from "@/types/database"

export async function getDashboardApi(
  role: UserRole,
  userId: string
): Promise<DashboardData> {
  // Oldest first, so the listing that has waited longest comes first
  let propertiesQuery = supabase
    .from("properties")
    .select("id, title, price, listing_type, status, main_image, neighborhood")
    .order("created_at", { ascending: true })

  let clientsQuery = supabase.from("clients").select("status")

  // From now on: a viewing earlier today is not the next one
  let upcomingQuery = supabase
    .from("viewings")
    .select(
      `id, scheduled_at, duration_minutes, client_id,
       property:properties(id, title, main_image, neighborhood),
       client:clients(full_name),
       agent:user_profiles!viewings_agent_id_user_profiles_fkey(full_name)`
    )
    .eq("status", "scheduled")
    .gte("scheduled_at", new Date().toISOString())
    .order("scheduled_at", { ascending: true })
    .limit(3)

  // Agents see only their own work. RLS enforces the security; these filters set the scope.
  if (role === "agent") {
    propertiesQuery = propertiesQuery.eq("agent_id", userId)
    clientsQuery = clientsQuery.eq("assigned_agent_id", userId)
    upcomingQuery = upcomingQuery.eq("agent_id", userId)
  }

  const [properties, clients, upcoming] = await Promise.all([
    propertiesQuery,
    clientsQuery,
    upcomingQuery,
  ])

  const failed = properties.error ?? clients.error ?? upcoming.error
  if (failed) throw toRequestError(failed, "Dashboard")

  // The client is not typed with the database schema yet, so rows need a cast
  const propertyRows = (properties.data ?? []) as DashboardProperty[]
  const upcomingRows = (upcoming.data ?? []) as unknown as DashboardViewing[]

  return {
    upcoming: upcomingRows,
    pending: propertyRows.filter((p) => p.status === "pending-approval"),
    listingCount: propertyRows.length,
    listingsByStatus: countByStatus(propertyRows),
    clientsByStatus: countByStatus(clients.data ?? []),
  }
}

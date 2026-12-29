import { durationOptions, propertyTypes } from "@/lib/constants"
import type { Property } from "@/types/database"
import { tz } from "@date-fns/tz"
import type { QueryClient } from "@tanstack/react-query"
import { isToday, isTomorrow } from "date-fns"

// The agency works in Dubai, so every date and time is shown and picked in
// Dubai time, wherever the user is. The database stores UTC.
export const DUBAI = "Asia/Dubai"

// For date-fns functions: isToday(date, { in: inDubai })
export const inDubai = tz(DUBAI)

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: DUBAI,
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

// "AED 2,500,000": Intl handles the currency and thousands separators
export function formatAmount(amount: number) {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(amount)
}

// Rentals are priced per year: "AED 145,000 a year"
export function formatPrice(price: number, listingType: string) {
  const amount = formatAmount(price)
  return listingType === "rent" ? `${amount} a year` : amount
}

export function formatSize(sqm: number) {
  return `${Math.round(sqm)} m²`
}

// "2 bed, 2 bath, 111 m²", or "Office, 2 bath, 180 m²" without bedrooms
export function formatSpecs(
  property: Pick<
    Property,
    "bedrooms" | "bathrooms" | "size_sqm" | "property_type"
  >
) {
  const type = propertyTypes.find((t) => t.value === property.property_type)

  return [
    property.bedrooms ? `${property.bedrooms} bed` : type?.label,
    property.bathrooms ? `${property.bathrooms} bath` : null,
    formatSize(property.size_sqm),
  ]
    .filter(Boolean)
    .join(", ")
}

export function formatViewingTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    timeZone: DUBAI,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

// The heading for a day: "Today", "Tomorrow", or "Friday"
export function formatDayName(iso: string) {
  const date = new Date(iso)
  if (isToday(date, { in: inDubai })) return "Today"
  if (isTomorrow(date, { in: inDubai })) return "Tomorrow"
  return date.toLocaleDateString("en-US", { timeZone: DUBAI, weekday: "long" })
}

// "16:30" today, "Tomorrow at 10:00", or "Sat, Jan 2 at 11:00"
export function formatViewingWhen(iso: string) {
  const time = formatViewingTime(iso)
  const name = formatDayName(iso)
  if (name === "Today") return time
  if (name === "Tomorrow") return `Tomorrow at ${time}`

  const day = new Date(iso).toLocaleDateString("en-US", {
    timeZone: DUBAI,
    weekday: "short",
    month: "short",
    day: "numeric",
  })
  return `${day} at ${time}`
}

// Minutes from the database: 45 → "45 minutes", 90 → "1.5 hours"
export function formatDuration(minutes: number) {
  const option = durationOptions.find((o) => o.value === String(minutes))
  return option?.label ?? `${minutes} minutes`
}

// "Four homes", but "12 homes": small numbers read better as words
export function numberWord(n: number) {
  const words = "No One Two Three Four Five Six Seven Eight Nine".split(" ")
  return words[n] ?? String(n)
}

// RLS hides clients assigned to another agent, so say so instead of "Unknown"
export function getClientLabel(viewing: {
  client: { full_name: string } | null
  client_id: number | null
}) {
  if (viewing.client) return viewing.client.full_name
  if (viewing.client_id) return "Client assigned to another agent"
  return "No client"
}

// RLS hides other people's profiles from agents: the listing has an agent,
// but the name does not arrive. That is not the same as having no agent
export function getAgentLabel(property: {
  agent?: { full_name: string } | null
  agent_id: string | null
}) {
  if (property.agent) return property.agent.full_name
  if (property.agent_id) return "Another agent"
  return "No agent"
}

function formatBudgetShort(amount: number) {
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)}M`
  }
  if (amount >= 1_000) {
    return `${Math.round(amount / 1_000)}K`
  }
  return String(amount)
}

export function formatBudgetRange(
  min: number | null,
  max: number | null
): string {
  if (min == null && max == null) return "Not specified"
  if (min != null && max != null)
    return `AED ${formatBudgetShort(min)} to ${formatBudgetShort(max)}`
  if (min != null) return `From AED ${formatBudgetShort(min)}`
  return `Up to AED ${formatBudgetShort(max!)}`
}

// Removes characters that break PostgREST's or() filter (commas, brackets)
// or act as wildcards (% _ *), so a search can never change the query
export function cleanSearch(term: string) {
  return term
    .replace(/[,()%_*\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

// Counts rows: { published: 14, sold: 2 }
export function countByStatus(rows: { status: string | null }[]) {
  const counts: Record<string, number> = {}

  for (const row of rows) {
    const status = row.status ?? "unknown"
    counts[status] = (counts[status] ?? 0) + 1
  }

  return counts
}

// A person's name and photo are joined into all of these lists, so a
// change to anyone's profile must refresh them all
const PEOPLE_KEYS = [
  ["user"],
  ["team"],
  ["clients"],
  ["properties"],
  ["property"],
  ["viewings"],
  ["dashboard"],
]

export function refreshPeople(queryClient: QueryClient) {
  // Only queries on screen refetch now; the rest refetch when visited
  PEOPLE_KEYS.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }))
}

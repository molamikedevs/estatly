import type {
  ClientStatus,
  PropertyStatus,
  ViewingStatus,
} from "@/types/database"

export const PAGE_SIZE = 8
export const DESC_MAX = 2000
export const SEARCH_DEBOUNCE_MS = 400
export const MAX_IMAGE_SIZE = 25 * 1024 * 1024
export const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"]
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

export const propertyTypes = [
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "townhouse", label: "Townhouse" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio" },
  { value: "office", label: "Office" },
  { value: "land", label: "Land" },
]

export const LISTING_TYPE_OPTIONS = [
  { value: "rent", label: "For rent" },
  { value: "sale", label: "For sale" },
]

// One list for the filter, the status menu and anywhere else
export const viewingStatusOptions: { value: ViewingStatus; label: string }[] = [
  { value: "scheduled", label: "Scheduled" },
  { value: "completed", label: "Completed" },
  { value: "offer-made", label: "Offer made" },
  { value: "no-show", label: "No show" },
  { value: "cancelled", label: "Cancelled" },
]

// A viewing can be moved if it has not happened yet, or the client did not come
export const RESCHEDULABLE_STATUSES: ViewingStatus[] = ["scheduled", "no-show"]

// The columns on the Clients page, and the client list on the Today page
export const CLIENT_STAGES: {
  status: ClientStatus
  label: string
  text: string
}[] = [
  {
    status: "active",
    label: "Active",
    text: "Still looking. The photo is the home from their latest viewing",
  },
  { status: "closed-won", label: "Won", text: "Bought or rented" },
  { status: "closed-lost", label: "Lost", text: "Went elsewhere" },
  { status: "inactive", label: "Inactive", text: "Paused for now" },
]

// In the order they show on the Today page
export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  published: "Published",
  "pending-approval": "Waiting for approval",
  "under-offer": "Under offer",
  sold: "Sold",
  rented: "Rented",
}

// Clients can only visit listings that are live
export const BOOKABLE_STATUSES: PropertyStatus[] = ["published", "under-offer"]

// Viewing lengths in minutes, as strings for select fields
export const DURATIONS = ["15", "30", "45", "60", "90"] as const

// Record forces a label for every duration: add one above and
// TypeScript errors here until it has a label
const DURATION_LABELS: Record<(typeof DURATIONS)[number], string> = {
  "15": "15 minutes",
  "30": "30 minutes",
  "45": "45 minutes",
  "60": "1 hour",
  "90": "1.5 hours",
}

export const durationOptions = DURATIONS.map((value) => ({
  value,
  label: DURATION_LABELS[value],
}))

// The tabs on the Viewings page. Each has one natural order
export const VIEWING_TABS = [
  { value: "upcoming", label: "Coming up" },
  { value: "earlier", label: "Earlier" },
  // "Scheduled" would show almost the same as "Coming up"
  ...viewingStatusOptions.filter(({ value }) => value !== "scheduled"),
]

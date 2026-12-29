import type { User as SupabaseUser } from "@supabase/supabase-js"

// ─── Enums / Unions ───────────────────────────────────

export type UserRole = "admin" | "manager" | "agent"

export type ListingType = "rent" | "sale"

/** Roles that can be created in the app. Admin is the actor, never created. */
export type CreatableRole = "agent" | "manager"

export type ClientStatus = "active" | "closed-won" | "closed-lost" | "inactive"

export type PropertySort =
  | "newest"
  | "oldest"
  | "price-desc"
  | "price-asc"
  | "views-desc"

export type PropertyType =
  | "apartment"
  | "villa"
  | "townhouse"
  | "penthouse"
  | "studio"
  | "office"
  | "land"

export type PropertyStatus =
  | "pending-approval"
  | "published"
  | "rented"
  | "sold"
  | "under-offer"

export type ViewingStatus =
  | "scheduled"
  | "completed"
  | "cancelled"
  | "no-show"
  | "offer-made"

// ─── User / Auth ──────────────────────────────────────

export interface UserProfile {
  id: number
  user_id: string
  role: UserRole
  full_name: string
  email: string
  phone?: string
  avatar?: string
  bio?: string
  specialization?: string
  is_active: boolean
  created_at: string
}

export interface AuthUser extends SupabaseUser {
  user_profile?: UserProfile
}

export interface UserLogin {
  email: string
  password: string
}

// A profile plus their workload, counted in the same query
export interface TeamMember extends UserProfile {
  listings: HomePreview[]
  active_client_count: number
  upcoming_viewing_count: number
}

// ─── Properties ───────────────────────────────────────

// Just enough of a property to show its photo and link to it
export interface HomePreview {
  id: number
  title: string
  main_image: string | null
}

export interface PropertyAgent {
  full_name: string
  email: string
  avatar: string | null
}

export interface Property {
  id: number
  created_at: string
  title: string
  description: string
  listing_type: ListingType
  property_type: PropertyType
  price: number
  bedrooms: number
  bathrooms: number
  size_sqm: number
  city: string
  neighborhood: string
  address: string
  latitude?: number
  longitude?: number
  status: PropertyStatus
  features: string[]
  amenities: string[]
  main_image: string
  gallery_images: string[]
  year_built?: number
  furnished: boolean
  // Null when no agent is assigned
  agent_id: string | null
  views_count: number
  // Joined agent data (from user_profiles via FK)
  agent?: PropertyAgent | null
}

// One photo in the property form: existing ones have a url,
// new ones also carry the File to upload
export type GalleryImage = {
  id: string
  url: string
  file?: File
}

// ─── Viewings ─────────────────────────────────────────

export interface Viewing {
  id: number
  created_at: string
  property_id: number
  client_id: number
  agent_id: string
  scheduled_at: string
  duration_minutes: number
  status: ViewingStatus
  notes: string | null
  feedback: string | null
  property: { title: string; city: string; main_image: string | null } | null
  client: { full_name: string } | null
  agent: { full_name: string } | null
}

// ─── Clients ──────────────────────────────────────────

export interface ClientAgent {
  full_name: string
  avatar: string | null
  email: string
}

export interface Client {
  id: number
  created_at: string
  full_name: string
  email: string
  phone: string | null
  nationality: string | null
  budget_min: number | null
  budget_max: number | null
  preferred_type: string | null
  preferred_locations: string[] | null
  notes: string | null
  assigned_agent_id: string | null
  status: ClientStatus
  agent: ClientAgent | null
  viewing_count: number
  // The property from their latest viewing
  latest_home: HomePreview | null
}

// ─── Settings ─────────────────────────────────────────
// One row in the agencies table; prices are always AED
export interface Settings {
  id: number
  created_at: string
  name: string
  commission_rate: number
  contact_email: string | null
  contact_phone: string | null
  default_viewing_duration: number
}

// ─── Queries ──────────────────────────────────────────

export interface ViewingsQueryParams {
  /** "upcoming" and "earlier" split at midnight today in Dubai */
  tab: "upcoming" | "earlier" | ViewingStatus
  page: number
  pageSize: number
  search: string
}

export interface PropertiesQueryParams {
  filter: ListingType | "all"
  sortBy: PropertySort
  page: number
  pageSize: number
  search: string
}

// ─── Dashboard ────────────────────────────────────────

export interface DashboardProperty {
  id: number
  title: string
  price: number
  listing_type: ListingType
  status: PropertyStatus
  main_image: string | null
  neighborhood: string | null
}

export interface DashboardViewing {
  id: number
  scheduled_at: string
  duration_minutes: number
  client_id: number | null
  property: {
    id: number
    title: string
    main_image: string | null
    neighborhood: string | null
  } | null
  client: { full_name: string } | null
  agent: { full_name: string } | null
}

export interface DashboardData {
  /** The next three viewings, soonest first */
  upcoming: DashboardViewing[]
  pending: DashboardProperty[]
  listingCount: number
  /** { published: 14, sold: 2 }. A status with no rows is missing */
  listingsByStatus: Record<string, number>
  clientsByStatus: Record<string, number>
}

import type { UserRole } from "@/types/database"
import type { LucideIcon } from "lucide-react"
import {
  Building2,
  CalendarDays,
  Clock,
  Settings,
  UserRound,
  Users,
} from "lucide-react"

export interface NavItem {
  label: string
  path: string
  /** A second page that belongs to the same menu item */
  alsoPath?: string
  icon: LucideIcon
  roles: UserRole[]
}

const EVERYONE: UserRole[] = ["admin", "manager", "agent"]

// The order here is the order on screen, in the top menu and the phone tabs.
// Roles must match the RoleProtected lists in App.tsx.
const NAV_ITEMS: NavItem[] = [
  { label: "Today", path: "/dashboard", icon: Clock, roles: EVERYONE },
  {
    label: "Properties",
    path: "/properties",
    icon: Building2,
    roles: EVERYONE,
  },
  { label: "Viewings", path: "/viewings", icon: CalendarDays, roles: EVERYONE },
  { label: "Clients", path: "/clients", icon: UserRound, roles: EVERYONE },
  {
    // One item for two pages. Tabs on the page switch between them
    label: "Team",
    path: "/agents",
    alsoPath: "/managers",
    icon: Users,
    roles: ["admin", "manager"],
  },
  { label: "Settings", path: "/settings", icon: Settings, roles: ["admin"] },
]

const PHONE_TABS = 4

export function getNavItems(role: UserRole) {
  return NAV_ITEMS.filter((item) => item.roles.includes(role))
}

// Phones: the first four are tabs, the rest go in "More" with the profile
export function getPhoneTabs(role: UserRole) {
  const items = getNavItems(role)
  return { tabs: items.slice(0, PHONE_TABS), more: items.slice(PHONE_TABS) }
}

// "/properties/42" counts as being inside "/properties"
function isInside(pathname: string, path: string) {
  return pathname === path || pathname.startsWith(`${path}/`)
}

export function isActiveItem(pathname: string, item: NavItem) {
  return (
    isInside(pathname, item.path) ||
    (item.alsoPath !== undefined && isInside(pathname, item.alsoPath))
  )
}

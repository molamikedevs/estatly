import type { UserRole } from "@/types/database"

// UI permissions: decide which buttons each role sees.
// Page access is set in App.tsx (RoleProtected). The database
// (RLS policies and triggers) is what actually enforces every rule.
export const can = {
  // Properties
  // RLS: admin and manager can update any property, agents only their own
  editAnyProperty: (role: UserRole) => ["admin", "manager"].includes(role),

  // RLS: admin only
  deleteProperty: (role: UserRole) => role === "admin",

  // The protect_listing_status trigger enforces this (sql/04-access-rules.sql)
  publishProperty: (role: UserRole) => ["admin", "manager"].includes(role),
}

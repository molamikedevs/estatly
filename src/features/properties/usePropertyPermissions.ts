import { useUser } from "@/features/auth/useUser"
import { can } from "@/lib/permissions"
import type { Property } from "@/types/database"

/** One place for "what can the current user do with this property". */
export function usePropertyPermissions(property: Property) {
  const { user } = useUser()
  const role = user?.user_profile?.role

  if (!role) {
    return {
      canEdit: false,
      canPublish: false,
      canSetSaleStatus: false,
      canDelete: false,
    }
  }

  // Agents edit only their own listings; managers and admins edit any
  const isOwner = property.agent_id === user?.id
  const canEdit = can.editAnyProperty(role) || (role === "agent" && isOwner)

  return {
    canEdit,
    canPublish: can.publishProperty(role),
    // A status change is an edit too, so it needs the same access
    canSetSaleStatus: canEdit && can.setSaleStatus(role),
    canDelete: can.deleteProperty(role),
  }
}

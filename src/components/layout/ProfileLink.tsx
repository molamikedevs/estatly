import UserAvatar from "@/components/common/UserAvatar"
import { SidebarMenuButton } from "@/components/ui/sidebar"
import { useUser } from "@/hooks/useUser"
import { ChevronRight } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { collapsedButton, hideWhenCollapsed } from "./AppSidebar"

export default function ProfileLink() {
  const { user } = useUser()
  const { pathname } = useLocation()

  if (!user) return null

  const name = user.user_profile?.full_name || user.email || "User"
  const role = user.user_profile?.role

  // Sidebar footer: avatar, name and role. Collapsed: avatar only.
  return (
    <SidebarMenuButton
      asChild
      size="lg"
      isActive={pathname === "/profile"}
      tooltip={name}
      className={`h-12 gap-3 ${collapsedButton}`}
    >
      <Link to="/profile">
        <UserAvatar name={name} src={user.user_profile?.avatar} size="sm" />
        <span
          className={`grid flex-1 text-left leading-tight ${hideWhenCollapsed}`}
        >
          <span className="truncate text-sm font-medium">{name}</span>
          <span className="truncate text-xs text-sidebar-foreground/60 capitalize">
            {role}
          </span>
        </span>
        <ChevronRight
          className={`ml-auto size-4 text-sidebar-foreground/40 ${hideWhenCollapsed}`}
        />
      </Link>
    </SidebarMenuButton>
  )
}

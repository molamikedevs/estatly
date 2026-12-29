import { useUser } from "@/hooks/useUser"
import { getNavItems, isActiveItem } from "@/lib/nav-items"
import type { Ref } from "react"
import { Link, useLocation } from "react-router-dom"
import Logo from "./Logo"

// Wide screens: the whole menu. Smaller screens: the name and the page's
// button, because the menu is at the bottom (MobileBottomNav)
export default function TopNav({
  actionBoxRef,
}: {
  actionBoxRef: Ref<HTMLDivElement>
}) {
  const { user } = useUser()
  const { pathname } = useLocation()
  const profile = user?.user_profile

  return (
    <header className="flex items-center justify-between gap-6 px-5 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12 lg:pt-4 lg:pb-3">
      <Logo />

      <nav aria-label="Main" className="hidden gap-6 lg:flex xl:gap-9">
        {profile &&
          getNavItems(profile.role).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={isActiveItem(pathname, item) ? "page" : undefined}
              className="tab"
            >
              {item.label}
            </Link>
          ))}
      </nav>

      <div className="flex min-h-11 items-center justify-end gap-5">
        <Link
          to="/profile"
          aria-current={pathname === "/profile" ? "page" : undefined}
          className="hidden tab lg:block"
        >
          {/* First name only, so the menu stays on one line */}
          {profile?.full_name.split(" ")[0] || "Profile"}
        </Link>
        <div ref={actionBoxRef} />
      </div>
    </header>
  )
}

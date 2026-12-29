import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useUser } from "@/hooks/useUser"
import { getPhoneTabs, isActiveItem, type NavItem } from "@/lib/nav-items"
import { cn } from "@/lib/utils"
import { Menu } from "lucide-react"
import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

// Shared by the tabs and the More button so they look identical
function tabClass(active: boolean) {
  return cn(
    "flex h-16 w-full flex-col items-center justify-center gap-1 border-t-2 text-[13px] select-none",
    "[-webkit-tap-highlight-color:transparent] active:bg-muted",
    active ? "border-brand text-brand" : "border-transparent"
  )
}

// The menu on phones and tablets
export default function MobileBottomNav() {
  const { user } = useUser()
  const { pathname } = useLocation()
  const role = user?.user_profile?.role

  if (!role) return null

  const { tabs, more } = getPhoneTabs(role)

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-xl">
        {tabs.map((item) => {
          const active = isActiveItem(pathname, item)
          return (
            <li key={item.path} className="min-w-0 flex-1">
              <Link
                to={item.path}
                aria-current={active ? "page" : undefined}
                className={tabClass(active)}
              >
                <item.icon className="size-6 stroke-[1.6]" />
                {item.label}
              </Link>
            </li>
          )
        })}

        {/* Always shown: it is the only way to the profile on a phone */}
        <li className="min-w-0 flex-1">
          <MoreSheet items={more} />
        </li>
      </ul>
    </nav>
  )
}

function MoreSheet({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useUser()
  const profile = user?.user_profile

  const active =
    pathname === "/profile" ||
    items.some((item) => isActiveItem(pathname, item))

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button type="button" className={tabClass(active)}>
          <Menu className="size-6 stroke-[1.6]" />
          More
        </button>
      </SheetTrigger>

      <SheetContent
        side="bottom"
        className="gap-0 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        <SheetHeader className="px-0">
          <SheetTitle>{profile?.full_name}</SheetTitle>
          <SheetDescription className="text-base capitalize">
            {profile?.role}
          </SheetDescription>
        </SheetHeader>

        <ul onClick={() => setOpen(false)}>
          {[{ label: "Your profile", path: "/profile" }, ...items].map(
            ({ label, path }) => (
              <li key={path} className="border-t">
                <Link to={path} className="block py-4 text-[17px]">
                  {label}
                </Link>
              </li>
            )
          )}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

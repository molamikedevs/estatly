import { cn } from "@/lib/utils"
import { Link } from "react-router-dom"

// The name is the logo. Links to the first page
export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/dashboard"
      className={cn(
        "font-heading text-[28px] leading-none text-brand",
        className
      )}
    >
      Estatly
    </Link>
  )
}

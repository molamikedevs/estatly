import { cn } from "@/lib/utils"

// fullScreen: app start and sign-in check. Otherwise: under the top menu.
export default function Loader({
  fullScreen = true,
}: {
  fullScreen?: boolean
}) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-center justify-center",
        fullScreen ? "min-h-svh" : "min-h-[60svh]"
      )}
    >
      <span className="animate-pulse font-heading text-2xl text-brand">
        Loading
      </span>
    </div>
  )
}

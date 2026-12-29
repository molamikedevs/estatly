import { viewingStatusOptions } from "@/lib/constants"
import type { ViewingStatus } from "@/types/database"

export default function ViewingStatusBadge({
  status,
}: {
  status: ViewingStatus
}) {
  const option = viewingStatusOptions.find((o) => o.value === status)
  return <span className="text-[15px]">{option?.label}</span>
}

import { Skeleton } from "@/components/ui/skeleton"

// Same shape as the real page, so nothing jumps when data arrives
export default function DashboardSkeleton() {
  return (
    <div role="status" className="space-y-10">
      <span className="sr-only">Loading</span>
      <Skeleton className="-mx-5 -mt-3 h-80 lg:-mx-12 lg:-mt-8 lg:h-[440px]" />
      <Skeleton className="h-60" />
    </div>
  )
}

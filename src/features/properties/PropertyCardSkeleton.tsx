import { Skeleton } from "@/components/ui/skeleton"

export default function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-2 p-3.5">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-3 border-t border-border/60 pt-2.5">
          <Skeleton className="h-3 w-7" />
          <Skeleton className="h-3 w-7" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  )
}

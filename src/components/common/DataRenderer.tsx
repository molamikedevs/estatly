import type { EmptyState } from "@/lib/states"
import type { ReactNode } from "react"
import EmptyMessage from "./EmptyMessage"
import ErrorMessage from "./ErrorMessage"

//Loading → error → empty → data

interface DataRendererProps<T> {
  data: T[] | undefined
  isLoading?: boolean
  error?: unknown
  loading?: ReactNode
  empty: EmptyState
  onRetry?: () => void
  render: (data: T[]) => ReactNode
}

export default function DataRenderer<T>({
  data,
  isLoading = false,
  error,
  loading,
  empty,
  onRetry,
  render,
}: DataRendererProps<T>) {
  if (isLoading) return <>{loading}</>

  if (error) {
    return <ErrorMessage error={error} onRetry={onRetry} />
  }

  if (!data || data.length === 0) {
    return <EmptyMessage empty={empty} />
  }

  return <>{render(data)}</>
}

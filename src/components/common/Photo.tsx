import { cn } from "@/lib/utils"
import { useState, type ReactNode } from "react"

interface PhotoProps {
  src?: string | null
  className?: string
  // Shown when there is no photo, or when it can't load
  fallback?: ReactNode
}

// Fills the box around it. The box sets the size and the empty colour
export default function Photo({ src, className, fallback }: PhotoProps) {
  // The link is saved, not just true, so a new photo gets its own chance
  const [failedSrc, setFailedSrc] = useState<string>()

  if (!src || src === failedSrc) return fallback

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={cn("size-full object-cover", className)}
    />
  )
}

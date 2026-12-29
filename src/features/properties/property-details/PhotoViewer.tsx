import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { useRef } from "react"

interface PhotoViewerProps {
  photos: string[]
  /** The photo to start on, or null when closed */
  openPhoto: number | null
  onClose: () => void
}

// Full screen photos in one row that scrolls sideways. The browser does the
// work: swipe and arrow keys scroll it, and CSS snaps to the nearest photo
export default function PhotoViewer({
  photos,
  openPhoto,
  onClose,
}: PhotoViewerProps) {
  const rowRef = useRef<HTMLUListElement>(null)

  function step(direction: 1 | -1) {
    const row = rowRef.current
    row?.scrollBy({ left: direction * row.clientWidth, behavior: "smooth" })
  }

  return (
    <Sheet
      open={openPhoto !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      {/* "dark": photos look better on a dark page, in both themes */}
      <SheetContent
        side="bottom"
        className="dark h-svh! gap-0 bg-background text-foreground"
        onOpenAutoFocus={(e) => {
          // Focus the row, so the arrow keys work at once
          e.preventDefault()
          rowRef.current?.focus()
        }}
      >
        <SheetTitle className="sr-only">Photos</SheetTitle>
        <SheetDescription className="sr-only">
          Use the arrow keys to see the next photo
        </SheetDescription>

        <ul
          ref={rowRef}
          tabIndex={0}
          className="scrollbar-hidden flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto outline-none"
        >
          {photos.map((url, i) => (
            <li
              key={url}
              // Runs when the photo appears: start on the one that was clicked
              ref={i === openPhoto ? (el) => el?.scrollIntoView() : undefined}
              className="flex w-full shrink-0 snap-center flex-col items-center justify-center gap-3 px-5 pt-14"
            >
              <img
                src={url}
                alt={`Photo ${i + 1} of ${photos.length}`}
                className="min-h-0 max-w-full flex-1 object-contain"
              />
              <p aria-hidden="true">
                {i + 1} of {photos.length}
              </p>
            </li>
          ))}
        </ul>

        {photos.length > 1 && (
          <div className="flex justify-center gap-8 pt-1 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <Button variant="link" onClick={() => step(-1)}>
              Previous
            </Button>
            <Button variant="link" onClick={() => step(1)}>
              Next
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

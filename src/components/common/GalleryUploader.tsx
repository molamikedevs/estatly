import { Button } from "@/components/ui/button"
import { IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/lib/constants"
import { resizeImage } from "@/lib/resizeImage"
import type { GalleryImage } from "@/types/database"
import { useRef, useState } from "react"
import { toast } from "sonner"

const MAX_IMAGES = 10

interface GalleryUploaderProps {
  value: GalleryImage[]
  onChange: (images: GalleryImage[]) => void
}

export default function GalleryUploader({
  value,
  onChange,
}: GalleryUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (!files.length) return

    const room = MAX_IMAGES - value.length
    if (room <= 0) {
      toast.error(`You can upload up to ${MAX_IMAGES} images`)
      return
    }

    const accepted = files.slice(0, room)
    if (files.length > room) {
      toast.error(`Only ${room} more image${room === 1 ? "" : "s"} allowed`)
    }

    setIsProcessing(true)
    try {
      const processed: GalleryImage[] = []
      for (const file of accepted) {
        if (!IMAGE_TYPES.includes(file.type)) {
          toast.error(`${file.name}: use JPG, PNG or WebP`)
          continue
        }
        if (file.size > MAX_IMAGE_SIZE) {
          toast.error(`${file.name}: too large to process`)
          continue
        }
        const optimized = await resizeImage(file, { maxSize: 1600 })
        processed.push({
          id: crypto.randomUUID(),
          file: optimized,
          // A temporary link to show the photo before it is uploaded. The
          // browser frees it when it is removed or the tab closes
          url: URL.createObjectURL(optimized),
        })
      }
      if (processed.length) onChange([...value, ...processed])
    } catch {
      toast.error("Couldn't process one of those images")
    } finally {
      setIsProcessing(false)
    }
  }

  function removeImage(id: string) {
    const target = value.find((img) => img.id === id)
    if (target?.file) URL.revokeObjectURL(target.url)
    onChange(value.filter((img) => img.id !== id))
  }

  function makeCover(id: string) {
    const target = value.find((img) => img.id === id)
    if (!target) return
    onChange([target, ...value.filter((img) => img.id !== id)])
  }

  const [cover, ...others] = value

  return (
    <div>
      {cover && (
        <>
          <div className="relative">
            <img src={cover.url} alt="" className="h-56 w-full object-cover" />
            <p className="absolute bottom-0 left-0 bg-muted pt-2 pr-4 font-medium">
              Cover photo
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeImage(cover.id)}
            className="mt-2 text-link"
          >
            Remove
          </button>
        </>
      )}

      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
        {others.map((image, i) => (
          <li key={image.id}>
            <img
              src={image.url}
              alt={`Photo ${i + 2}`}
              className="h-24 w-full object-cover"
            />
            <div className="mt-1.5 flex justify-between text-[15px]">
              <button
                type="button"
                onClick={() => makeCover(image.id)}
                className="text-link"
              >
                Use as cover
              </button>
              <button
                type="button"
                onClick={() => removeImage(image.id)}
                className="text-link"
              >
                Remove
              </button>
            </div>
          </li>
        ))}

        {value.length < MAX_IMAGES && (
          <li>
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="h-24 w-full"
            >
              {isProcessing ? "Adding…" : "Add photos"}
            </Button>
          </li>
        )}
      </ul>

      <p className="mt-4 text-muted-foreground">
        JPG, PNG or WebP. {value.length} of {MAX_IMAGES} photos.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept={IMAGE_TYPES.join(",")}
        multiple
        className="hidden"
        onChange={handleFiles}
      />
    </div>
  )
}

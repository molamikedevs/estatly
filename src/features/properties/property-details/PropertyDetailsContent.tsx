import BackLink from "@/components/common/BackLink"
import type { Property } from "@/types/database"
import { useEffect, useRef, useState } from "react"
import { useIncrementPropertyViews } from "../useIncrementPropertyViews"
import PhotoViewer from "./PhotoViewer"
import PropertySidebar from "./PropertySidebar"

export default function PropertyDetailsContent({
  property,
}: {
  property: Property
}) {
  const { incrementViews } = useIncrementPropertyViews()

  // Count one view per listing opened. The ref stops React StrictMode
  // in development from counting every visit twice.
  const countedId = useRef<number | null>(null)
  useEffect(() => {
    if (countedId.current === property.id) return
    countedId.current = property.id
    incrementViews(property.id)
  }, [property.id, incrementViews])

  // The photo to show in the viewer. null: the viewer is closed
  const [openPhoto, setOpenPhoto] = useState<number | null>(null)
  const [failed, setFailed] = useState<string[]>([])

  const photos = (property.gallery_images ?? []).filter(
    (url) => !failed.includes(url)
  )
  const markFailed = (url: string) => setFailed((list) => [...list, url])

  return (
    <>
      {/* The first photo fills the width, so it cancels the page padding */}
      <header className="relative -mx-5 -mt-3 lg:-mx-12 lg:-mt-8">
        <div className="h-[380px] bg-muted lg:h-[540px]">
          {photos.length > 0 && (
            <img
              src={photos[0]}
              alt=""
              onError={() => markFailed(photos[0])}
              className="size-full object-cover"
            />
          )}
        </div>

        {photos.length > 0 && (
          <button
            type="button"
            onClick={() => setOpenPhoto(0)}
            className="absolute top-0 right-0 bg-background px-5 py-2.5 lg:pr-12"
          >
            <span className="text-link">
              {photos.length === 1
                ? "See the photo"
                : `See all ${photos.length} photos`}
            </span>
          </button>
        )}

        <div className="absolute bottom-0 left-0 max-w-[88%] bg-background pt-4 pr-6 pl-5 lg:max-w-[70%] lg:pt-6 lg:pr-12 lg:pl-12">
          <BackLink route="/properties" label="Back to properties" />
          <h1 className="mt-2 text-[27px] lg:text-[44px]">{property.title}</h1>
          <p className="mt-1 text-muted-foreground">{property.address}</p>
        </div>
      </header>

      <div className="mt-6 grid gap-9 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:gap-16">
        {/* First in the page, so phones show the price before the story */}
        <div className="lg:order-last">
          <PropertySidebar property={property} />
        </div>

        <div className="min-w-0">
          <p className="max-w-[60ch] text-[19px] leading-relaxed whitespace-pre-line">
            {property.description}
          </p>

          {photos.length > 1 && (
            <ul className="mt-8 flex flex-wrap gap-4">
              {photos.slice(1).map((url, i) => (
                <li key={url} className="h-[210px] grow basis-40 first:grow-2">
                  <button
                    type="button"
                    onClick={() => setOpenPhoto(i + 1)}
                    aria-label={`Open photo ${i + 2}`}
                    className="size-full"
                  >
                    <img
                      src={url}
                      alt=""
                      loading="lazy"
                      onError={() => markFailed(url)}
                      className="size-full object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            <NameList title="Features" names={property.features} />
            <NameList title="In the building" names={property.amenities} />
          </div>
        </div>
      </div>

      <PhotoViewer
        photos={photos}
        openPhoto={openPhoto}
        onClose={() => setOpenPhoto(null)}
      />
    </>
  )
}

function NameList({ title, names }: { title: string; names: string[] | null }) {
  if (!names?.length) return null

  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-3">
        {names.map((name) => (
          <li key={name} className="border-t py-2.5">
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}

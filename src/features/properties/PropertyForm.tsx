import BackLink from "@/components/common/BackLink"
import GalleryUploader from "@/components/common/GalleryUploader"
import PageTitle from "@/components/common/PageTitle"
import SelectField from "@/components/form-components/SelectField"
import SwitchField from "@/components/form-components/SwitchField"
import TagField from "@/components/form-components/TagField"
import TextareaField from "@/components/form-components/TextareaField"
import TextField from "@/components/form-components/TextField"
import { Button } from "@/components/ui/button"
import { DESC_MAX, LISTING_TYPE_OPTIONS, propertyTypes } from "@/lib/constants"
import type { Property } from "@/types/database"
import { Controller, useWatch } from "react-hook-form"
import { Link } from "react-router-dom"
import { usePropertyForm } from "./usePropertyForm"

// A full page. No property: add a new one. With a property: edit it
export default function PropertyForm({ property }: { property?: Property }) {
  const { form, isPending, onSubmit, backTo } = usePropertyForm(property)
  const { control } = form
  const listingType = useWatch({ control, name: "listing_type" })
  const title = property ? "Edit property" : "Add a property"

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto min-h-svh max-w-[1440px] lg:grid lg:grid-cols-[420px_minmax(0,1fr)]"
    >
      <PageTitle title={title} />

      <div className="bg-muted px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-8 lg:p-12">
        <BackLink
          route={backTo}
          label={property ? "Back to the property" : "Back to properties"}
        />
        <h1 className="mt-6 lg:text-[40px]">{title}</h1>
        {!property && (
          <p className="mt-3">
            It goes live after a manager or admin approves it.
          </p>
        )}
        <div className="mt-8">
          {/* Not a normal input, so Controller passes the value and onChange */}
          <Controller
            control={control}
            name="gallery_images"
            render={({ field }) => (
              <GalleryUploader value={field.value} onChange={field.onChange} />
            )}
          />
        </div>
      </div>

      <main className="space-y-10 px-5 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] lg:px-16 lg:py-12">
        <section className="space-y-6">
          <h2 className="text-2xl">About the home</h2>
          <TextField
            control={control}
            name="title"
            id="title"
            label="Title"
            placeholder="Two bedroom with a skyline view in Dubai Marina"
          />
          <TextareaField
            control={control}
            name="description"
            id="description"
            label="Description"
            maxLength={DESC_MAX}
          />
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <SelectField
              control={control}
              name="listing_type"
              id="listing_type"
              label="Listing type"
              options={LISTING_TYPE_OPTIONS}
            />
            <SelectField
              control={control}
              name="property_type"
              id="property_type"
              label="Property type"
              options={propertyTypes}
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl">Price and size</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <TextField
              control={control}
              name="price"
              id="price"
              label={
                listingType === "rent" ? "Yearly rent (AED)" : "Price (AED)"
              }
              type="number"
            />
            <TextField
              control={control}
              name="size_sqm"
              id="size"
              label="Size (m²)"
              type="number"
            />
            <TextField
              control={control}
              name="bedrooms"
              id="bedrooms"
              label="Bedrooms"
              type="number"
            />
            <TextField
              control={control}
              name="bathrooms"
              id="bathrooms"
              label="Bathrooms"
              type="number"
            />
          </div>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <TextField
              control={control}
              name="year_built"
              id="year"
              label="Year built"
              type="number"
              optional
            />
            <SwitchField
              control={control}
              name="furnished"
              id="furnished"
              label="Furnished"
              description="It comes with furniture"
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl">Where it is</h2>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.4fr]">
            <TextField control={control} name="city" id="city" label="City" />
            <TextField
              control={control}
              name="neighborhood"
              id="neighborhood"
              label="Area"
            />
            <TextField
              control={control}
              name="address"
              id="address"
              label="Address"
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl">What it has</h2>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <TagField
              control={control}
              name="features"
              label="Features of the home"
              placeholder="Balcony"
            />
            <TagField
              control={control}
              name="amenities"
              label="In the building"
              placeholder="Swimming pool"
            />
          </div>
        </section>

        <div className="flex items-center justify-end gap-6">
          <Link to={backTo} className="text-link">
            Cancel
          </Link>
          <Button type="submit" size="lg" disabled={isPending}>
            {isPending ? "Saving…" : property ? "Save changes" : "Add property"}
          </Button>
        </div>
      </main>
    </form>
  )
}

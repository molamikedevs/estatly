import DataRenderer from "@/components/common/DataRenderer"
import Filter from "@/components/common/Filter"
import PageTitle from "@/components/common/PageTitle"
import Pagination from "@/components/common/Pagination"
import SearchInput from "@/components/common/SearchInput"
import SortBy from "@/components/common/SortBy"
import PageAction from "@/components/layout/PageAction"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { SKELETON_KEYS } from "@/lib/constants"
import { EMPTY_PROPERTIES, EMPTY_PROPERTIES_FILTERED } from "@/lib/states"
import { Link } from "react-router-dom"
import PropertyCard from "./PropertyCard"
import PropertyRows from "./PropertyRows"
import { useProperties } from "./useProperties"

export default function PropertiesList() {
  const { properties, count, isLoading, error, refetch, isFiltered } =
    useProperties()

  return (
    <>
      <PageTitle title="Properties" />
      <PageAction>
        <Button asChild variant="page">
          <Link to="/properties/new">Add property</Link>
        </Button>
      </PageAction>

      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <h1>
          {/* "Properties" while loading and when nothing matches */}
          {count === 0 && "Properties"}
          {count === 1 && "1 property"}
          {count > 1 && `${count} properties`}
        </h1>

        {/* Always visible, so a search with no results can be cleared */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 max-lg:w-full sm:gap-x-8">
          <Filter
            filterField="listing_type"
            options={[
              { value: "all", label: "All" },
              { value: "rent", label: "For rent" },
              { value: "sale", label: "For sale" },
            ]}
          />
          <SearchInput />
          <SortBy
            options={[
              { value: "newest", label: "Newest first" },
              { value: "oldest", label: "Oldest first" },
              { value: "price-desc", label: "Highest price" },
              { value: "price-asc", label: "Lowest price" },
              { value: "views-desc", label: "Most views" },
            ]}
          />
        </div>
      </div>

      <div className="mt-6 lg:mt-9">
        <DataRenderer
          data={properties}
          isLoading={isLoading}
          error={error}
          onRetry={() => refetch()}
          empty={isFiltered ? EMPTY_PROPERTIES_FILTERED : EMPTY_PROPERTIES}
          loading={
            <PropertyRows>
              {SKELETON_KEYS.map((key) => (
                <Skeleton key={key} className="h-[290px]" />
              ))}
            </PropertyRows>
          }
          render={(items) => (
            <>
              <PropertyRows>
                {items.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </PropertyRows>
              <div className="mt-11">
                <Pagination count={count} />
              </div>
            </>
          )}
        />
      </div>
    </>
  )
}

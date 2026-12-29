import DataRenderer from "@/components/common/DataRenderer"
import Filter from "@/components/common/Filter"
import PageTitle from "@/components/common/PageTitle"
import Pagination from "@/components/common/Pagination"
import SearchInput from "@/components/common/SearchInput"
import { Skeleton } from "@/components/ui/skeleton"
import { VIEWING_TABS } from "@/lib/constants"
import { formatDate, formatDayName, numberWord } from "@/lib/helpers"
import { EMPTY_VIEWINGS, EMPTY_VIEWINGS_FILTERED } from "@/lib/states"
import { cn } from "@/lib/utils"
import type { Viewing } from "@/types/database"
import { useViewings } from "./useViewings"
import ViewingRow from "./ViewingRow"

// The viewings arrive in date order, so each new date starts a new group
function groupByDay(viewings: Viewing[]) {
  const days: { date: string; viewings: Viewing[] }[] = []

  for (const viewing of viewings) {
    const date = formatDate(viewing.scheduled_at)
    const lastDay = days.at(-1)

    if (lastDay?.date === date) lastDay.viewings.push(viewing)
    else days.push({ date, viewings: [viewing] })
  }

  return days
}

export default function ViewingsList() {
  const { viewings, count, isLoading, error, refetch, isDefault } =
    useViewings()

  return (
    <>
      <PageTitle title="Viewings" />

      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <h1>
          {isDefault && viewings ? getHeading(viewings, count) : "Viewings"}
        </h1>
        <SearchInput />
      </div>

      {/* Scrolls sideways on phones */}
      <div className="mt-2 scrollbar-hidden overflow-x-auto max-lg:-mx-5 max-lg:px-5">
        <Filter filterField="status" options={VIEWING_TABS} />
      </div>

      <div className="mt-6">
        <DataRenderer
          data={viewings}
          isLoading={isLoading}
          error={error}
          onRetry={() => refetch()}
          loading={<Skeleton className="h-96" />}
          empty={isDefault ? EMPTY_VIEWINGS : EMPTY_VIEWINGS_FILTERED}
          render={(items) => (
            <>
              {groupByDay(items).map((day) => (
                <ViewingDay key={day.date} {...day} />
              ))}
              <div className="mt-10">
                <Pagination count={count} />
              </div>
            </>
          )}
        />
      </div>
    </>
  )
}

function getHeading(viewings: Viewing[], count: number) {
  const today = viewings.filter(
    (v) => v.status === "scheduled" && formatDayName(v.scheduled_at) === "Today"
  ).length

  // The whole page is today and there is a next page, so the number is higher
  if (today === viewings.length && count > today) return "Viewings today"
  if (today === 1) return "One viewing today"
  return `${numberWord(today)} viewings today`
}

function ViewingDay({ date, viewings }: { date: string; viewings: Viewing[] }) {
  const name = formatDayName(viewings[0].scheduled_at)

  return (
    <section
      className={cn(
        "gap-10 lg:grid lg:grid-cols-[180px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]",
        // Today stands out, from edge to edge
        name === "Today"
          ? "-mx-5 bg-muted px-5 py-6 lg:-mx-12 lg:px-12 lg:py-9"
          : "mt-9"
      )}
    >
      <div className="mb-4">
        <h2 className="text-[30px] leading-tight">{name}</h2>
        <p className="text-muted-foreground">{date}</p>
      </div>
      <ul>
        {viewings.map((viewing) => (
          <ViewingRow key={viewing.id} viewing={viewing} />
        ))}
      </ul>
    </section>
  )
}

import {
  formatDuration,
  formatViewingWhen,
  getClientLabel,
  inDubai,
} from "@/lib/helpers"
import type { DashboardViewing } from "@/types/database"
import { isToday } from "date-fns"
import { Link } from "react-router-dom"

interface NextViewingsProps {
  viewings: DashboardViewing[]
  isAgent: boolean
}

// The next viewing with a big photo, and the two after it
export default function NextViewings({ viewings, isAgent }: NextViewingsProps) {
  const [next, ...later] = viewings

  if (!next) {
    return (
      <section className="bg-muted p-5 max-lg:-mx-5 lg:p-12">
        <h1>No viewings planned</h1>
        <p className="mt-2 text-muted-foreground">
          When you schedule one, it shows here with its photo.
        </p>
      </section>
    )
  }

  // Agents only see their own viewings, so their name adds nothing
  function getPeople(viewing: DashboardViewing) {
    const client = getClientLabel(viewing)
    const agent = viewing.agent?.full_name.split(" ")[0]
    return isAgent || !agent ? `With ${client}` : `${client} with ${agent}`
  }

  const allToday = later.every((viewing) =>
    isToday(new Date(viewing.scheduled_at), { in: inDubai })
  )
  const area = next.property?.neighborhood

  return (
    // The photo goes to the edges, so it cancels the page padding
    <div className="-mx-5 -mt-3 lg:-mx-12 lg:-mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(380px,36%)]">
      <section className="relative h-80 bg-muted lg:h-auto lg:min-h-[440px]">
        {next.property?.main_image && (
          <img
            src={next.property.main_image}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <div className="absolute bottom-0 left-0 max-w-[88%] bg-background pt-4 pr-6 pl-5 lg:pt-6 lg:pr-10 lg:pl-12">
          <p className="text-muted-foreground">
            Next viewing, {formatDuration(next.duration_minutes)}
          </p>
          <h1 className="text-[29px] lg:text-[40px]">
            {formatViewingWhen(next.scheduled_at)}
            {area && ` in ${area}`}
          </h1>
          <p className="mt-1.5">{getPeople(next)}</p>
          {next.property && (
            <Link
              to={`/properties/${next.property.id}`}
              className="mt-1.5 inline-block text-link"
            >
              See the property
            </Link>
          )}
        </div>
      </section>

      <section className="px-5 pt-7 lg:bg-muted lg:px-10 lg:py-9">
        <h2 className="text-2xl">
          {later.length === 0
            ? "Nothing after that"
            : allToday
              ? "Later today"
              : "After that"}
        </h2>

        <ul className="mt-5 space-y-6">
          {later.map((viewing) => (
            <li
              key={viewing.id}
              className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-4 lg:grid-cols-[140px_minmax(0,1fr)] lg:gap-5"
            >
              <div className="h-[78px] bg-muted lg:h-[104px]">
                {viewing.property?.main_image && (
                  <img
                    src={viewing.property.main_image}
                    alt=""
                    className="size-full object-cover"
                  />
                )}
              </div>
              <div>
                <p className="font-heading text-2xl leading-tight">
                  {formatViewingWhen(viewing.scheduled_at)}
                </p>
                {viewing.property && (
                  <Link
                    to={`/properties/${viewing.property.id}`}
                    className="mt-0.5 block underline-offset-4 hover:underline"
                  >
                    {viewing.property.title}
                  </Link>
                )}
                <p className="text-muted-foreground">{getPeople(viewing)}</p>
              </div>
            </li>
          ))}
        </ul>

        <Link to="/viewings" className="mt-6 inline-block text-link">
          See all viewings
        </Link>
      </section>
    </div>
  )
}

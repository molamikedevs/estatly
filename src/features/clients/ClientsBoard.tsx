import CreateButton from "@/components/common/CreateButton"
import DataRenderer from "@/components/common/DataRenderer"
import PageTitle from "@/components/common/PageTitle"
import { Skeleton } from "@/components/ui/skeleton"
import { CLIENT_STAGES } from "@/lib/constants"
import { numberWord } from "@/lib/helpers"
import { EMPTY_CLIENTS } from "@/lib/states"
import { cn } from "@/lib/utils"
import type { Client, ClientStatus } from "@/types/database"
import { useState } from "react"
import ClientForm from "./ClientForm"
import ClientItem from "./ClientItem"
import { useClients } from "./useClients"

function getHeading(clients: Client[]) {
  const looking = clients.filter((c) => c.status === "active").length
  if (looking === 1) return "One client is still looking"
  return `${numberWord(looking)} clients are still looking`
}

export default function ClientsBoard() {
  const { clients, isLoading, error, refetch } = useClients()
  // Phones show one stage at a time
  const [phoneStage, setPhoneStage] = useState<ClientStatus>("active")

  // Every stage with its clients, also when it has none
  const stages = CLIENT_STAGES.map((stage) => ({
    ...stage,
    clients: (clients ?? []).filter((c) => c.status === stage.status),
  }))

  return (
    <>
      <PageTitle title="Clients" />
      <CreateButton
        label="Add client"
        size="md"
        title="Add a client"
        description="Contact details and what they are looking for."
      >
        {(onClose) => <ClientForm onClose={onClose} />}
      </CreateButton>

      <h1>{clients ? getHeading(clients) : "Clients"}</h1>

      <div className="mt-3 lg:mt-7">
        <DataRenderer
          data={clients}
          isLoading={isLoading}
          error={error}
          onRetry={() => refetch()}
          loading={<Skeleton className="h-96" />}
          empty={EMPTY_CLIENTS}
          render={() => (
            <>
              {/* Phones: these tabs choose the stage. Wider screens show all */}
              <div
                role="group"
                aria-label="Stage"
                className="mb-3 flex justify-between md:hidden"
              >
                {stages.map(({ status, label, clients }) => (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={status === phoneStage}
                    onClick={() => setPhoneStage(status)}
                    className="tab"
                  >
                    {label} {clients.length}
                  </button>
                ))}
              </div>

              {/* Active is the long list, so it gets the full width and as
                  many columns as fit. The other three share the row below */}
              <div className="grid gap-x-10 md:grid-cols-3">
                {stages.map(({ status, label, text, clients }) => (
                  <section
                    key={status}
                    className={cn(
                      "min-w-0 py-7 lg:py-9",
                      status === "active" &&
                        "-mx-5 bg-muted px-5 md:col-span-3 lg:-mx-12 lg:px-12",
                      status !== phoneStage && "max-md:hidden"
                    )}
                  >
                    <h2 className="text-[28px] leading-tight">
                      {label}{" "}
                      <span className="text-brand">{clients.length}</span>
                    </h2>
                    <p className="mt-0.5 mb-4 text-muted-foreground">{text}</p>
                    <ul
                      className={cn(
                        "grid gap-x-8 gap-y-9",
                        status === "active" &&
                          "sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]"
                      )}
                    >
                      {clients.map((client) => (
                        <ClientItem
                          key={client.id}
                          client={client}
                          large={status === "active"}
                        />
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </>
          )}
        />
      </div>
    </>
  )
}

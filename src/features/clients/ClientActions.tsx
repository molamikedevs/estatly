import ConfirmDelete from "@/components/common/ConfirmDelete"
import FormSheet from "@/components/form-components/FormSheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CLIENT_STAGES } from "@/lib/constants"
import type { Client } from "@/types/database"
import { useState } from "react"
import ClientForm from "./ClientForm"
import { useDeleteClient } from "./useDeleteClient"
import { useMoveClient } from "./useMoveClient"

// "Edit" and "Move", with the form and the question that they open
export default function ClientActions({ client }: { client: Client }) {
  const { moveClient } = useMoveClient()
  const { deleteClient, isPending: isDeleting } = useDeleteClient()
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  // Clients with viewings are records: close them with a stage, not a delete
  const canDelete = client.viewing_count === 0
  const otherStages = CLIENT_STAGES.filter((s) => s.status !== client.status)

  return (
    <>
      <button
        type="button"
        onClick={() => setEditOpen(true)}
        aria-label={`Edit ${client.full_name}`}
        className="text-link"
      >
        Edit
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Move ${client.full_name}`}
          className="text-link"
        >
          Move
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel>Move to</DropdownMenuLabel>
          {otherStages.map(({ status, label }) => (
            <DropdownMenuItem
              key={status}
              onSelect={() => moveClient({ id: client.id, status })}
            >
              {label}
            </DropdownMenuItem>
          ))}
          {canDelete && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setDeleteOpen(true)}>
                Delete
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <FormSheet
        open={editOpen}
        onOpenChange={setEditOpen}
        size="md"
        title="Edit client"
        description="Contact details and what they are looking for."
      >
        <ClientForm client={client} onClose={() => setEditOpen(false)} />
      </FormSheet>

      <ConfirmDelete
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        isPending={isDeleting}
        title="Delete this client?"
        description="Only for clients added by mistake. This can't be undone."
        onConfirm={() => deleteClient(client.id)}
      />
    </>
  )
}

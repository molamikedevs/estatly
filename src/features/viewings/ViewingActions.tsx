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
import { RESCHEDULABLE_STATUSES, viewingStatusOptions } from "@/lib/constants"
import type { Viewing } from "@/types/database"
import { useState } from "react"
import RescheduleForm from "./RescheduleForm"
import { useDeleteViewing } from "./useDeleteViewing"
import { useSetViewingStatus } from "./useSetViewingStatus"

// The "Change" menu, with the form and the question that it opens
export default function ViewingActions({ viewing }: { viewing: Viewing }) {
  const { setStatus } = useSetViewingStatus()
  const { deleteViewing, isPending: isDeleting } = useDeleteViewing()
  const [moveOpen, setMoveOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  // Same rules the API enforces: the menu hides what the query would refuse
  const canMove = RESCHEDULABLE_STATUSES.includes(viewing.status)
  // Viewings that happened are records: they get a status, not a delete
  const canDelete = viewing.status === "scheduled"
  const otherStatuses = viewingStatusOptions.filter(
    (option) => option.value !== viewing.status
  )

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Change the viewing of ${viewing.property?.title}`}
          className="text-link"
        >
          Change
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-52">
          {canMove && (
            <>
              <DropdownMenuItem onSelect={() => setMoveOpen(true)}>
                Move to another time
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuLabel>Set status</DropdownMenuLabel>
          {otherStatuses.map(({ value, label }) => (
            <DropdownMenuItem
              key={value}
              onSelect={() => setStatus({ id: viewing.id, status: value })}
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
        open={moveOpen}
        onOpenChange={setMoveOpen}
        title="Move viewing"
        description="Pick a new date, time or duration."
      >
        <RescheduleForm viewing={viewing} onClose={() => setMoveOpen(false)} />
      </FormSheet>

      <ConfirmDelete
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        isPending={isDeleting}
        title="Delete this viewing?"
        description="Only for viewings added by mistake. This can't be undone."
        onConfirm={() => deleteViewing(viewing.id)}
      />
    </>
  )
}

import { FormFooter } from "@/components/form-components/FormFooter"
import TextField from "@/components/form-components/TextField"
import { Button } from "@/components/ui/button"
import { isDemoEmail } from "@/lib/demo"
import {
  teamMemberFormSchema,
  type TeamMemberFormValues,
} from "@/lib/validation"
import type { TeamMember } from "@/types/database"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useSetMemberActive } from "./useSetMemberActive"
import { useUpdateTeamMember } from "./useUpdateTeamMember"

interface TeamMemberEditFormProps {
  member: TeamMember
  onClose: () => void
}

export default function TeamMemberEditForm({
  member,
  onClose,
}: TeamMemberEditFormProps) {
  const { updateMember, isPending } = useUpdateTeamMember()

  const { control, handleSubmit } = useForm<TeamMemberFormValues>({
    resolver: zodResolver(teamMemberFormSchema),
    mode: "onTouched",
    defaultValues: {
      full_name: member.full_name ?? "",
      phone: member.phone ?? "",
      specialization: member.specialization ?? "",
    },
  })

  const onSubmit = handleSubmit((values) => {
    updateMember({ userId: member.user_id, values }, { onSuccess: onClose })
  })

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-1 flex-col overflow-hidden"
    >
      <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
        <TextField
          control={control}
          name="full_name"
          id="member-name"
          label="Full name"
        />
        <TextField
          control={control}
          name="phone"
          id="member-phone"
          label="Phone"
          type="tel"
          placeholder="+971 50 000 0000"
          optional
        />
        <TextField
          control={control}
          name="specialization"
          id="member-specialization"
          label="Specialization"
          placeholder="Residential sales"
          optional
        />

        <AccessSection member={member} onClose={onClose} />
      </div>

      <FormFooter
        canSave={!isPending}
        isSubmitting={isPending}
        onCancel={onClose}
        submitLabel="Save changes"
        submittingLabel="Saving…"
      />
    </form>
  )
}

// Removing access keeps the person's work. It only stops them signing in
function AccessSection({ member, onClose }: TeamMemberEditFormProps) {
  const { setActive, isPending } = useSetMemberActive()

  // The database also blocks this; hiding it avoids a confusing error
  if (isDemoEmail(member.email)) return null

  return (
    <section className="border-t pt-7">
      <h3 className="text-xl">Access</h3>
      <p className="mt-1 mb-4 text-muted-foreground">
        {member.is_active
          ? "Without access they can't sign in. Their listings and clients stay."
          : "They can't sign in now. Their listings and clients are still here."}
      </p>
      <Button
        type="button"
        variant="outline"
        disabled={isPending}
        onClick={() =>
          setActive(
            { userId: member.user_id, isActive: !member.is_active },
            { onSuccess: onClose }
          )
        }
      >
        {member.is_active ? "Remove access" : "Give access again"}
      </Button>
    </section>
  )
}

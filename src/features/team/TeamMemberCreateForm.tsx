import { FormFooter } from "@/components/form-components/FormFooter"
import PasswordField from "@/components/form-components/PasswordField"
import TextField from "@/components/form-components/TextField"
import type { CreatableRole } from "@/types/database"
import { useTeamMemberCreateForm } from "./useTeamMemberCreateForm"

interface TeamMemberCreateFormProps {
  role: CreatableRole
  onClose: () => void
}

export default function TeamMemberCreateForm({
  role,
  onClose,
}: TeamMemberCreateFormProps) {
  const { form, isPending, onSubmit } = useTeamMemberCreateForm({
    role,
    onClose,
  })
  const { control } = form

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
          id="member-new-name"
          label="Full name"
          placeholder="Omar Al-Rashid"
          autoComplete="off"
        />
        <TextField
          control={control}
          name="email"
          id="member-new-email"
          label="Email"
          type="email"
          placeholder="name@agency.com"
          autoComplete="off"
        />
        <PasswordField
          control={control}
          name="password"
          id="member-new-password"
          label="Temporary password"
          placeholder="At least 8 characters"
        />

        <p className="bg-muted p-4">
          Share the email and password with the {role} yourself. They can change
          the password from their profile after signing in.
        </p>
      </div>

      <FormFooter
        canSave={!isPending}
        isSubmitting={isPending}
        onCancel={onClose}
        submitLabel={`Add ${role}`}
        submittingLabel="Adding…"
      />
    </form>
  )
}

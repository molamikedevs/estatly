import TextField from "@/components/form-components/TextField"
import { Button } from "@/components/ui/button"
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useSendPasswordReset } from "./useSendPasswordReset"

export default function ForgotPasswordForm() {
  const { sendReset, isPending, isSent } = useSendPasswordReset()

  const { control, handleSubmit } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  })

  // Same message whether the account exists or not, so emails can't be probed
  if (isSent) {
    return (
      <p role="status" className="bg-muted p-5">
        If an account exists for that email, a reset link is on its way. Check
        your inbox and spam folder.
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit((values) => sendReset(values))}
      noValidate
      className="space-y-5"
    >
      <TextField
        control={control}
        name="email"
        id="reset-email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@agency.com"
        required
      />
      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  )
}

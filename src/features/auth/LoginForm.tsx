import PasswordField from "@/components/form-components/PasswordField"
import TextField from "@/components/form-components/TextField"
import { Button } from "@/components/ui/button"
import { useLogin } from "@/features/auth/useLogin"
import { DEMO_ACCOUNTS, DEMO_PASSWORD, type DemoRole } from "@/lib/demo"
import { loginSchema } from "@/lib/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"
import type { z } from "zod"

type LoginFormValues = z.infer<typeof loginSchema>

const DEMO_ROLES: { role: DemoRole; text: string }[] = [
  { role: "admin", text: "Approves listings, runs the team and the settings" },
  { role: "manager", text: "Approves listings, sees every client and viewing" },
  { role: "agent", text: "Works on their own listings and clients" },
]

export default function LoginForm() {
  const { isPending, login } = useLogin()

  const { control, handleSubmit, resetField } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    // Validate a field when the user leaves it, not on every keystroke
    mode: "onTouched",
  })

  const onSubmit = handleSubmit((values) => {
    login(values, {
      // Keep the email on a failed attempt: only clear the password
      onError: () => resetField("password"),
    })
  })

  // Demo buttons skip the form: there is nothing to type or validate
  function signInAs(role: DemoRole) {
    login({ email: DEMO_ACCOUNTS[role], password: DEMO_PASSWORD })
  }

  return (
    <div className="flex flex-col gap-9">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <TextField
          control={control}
          name="email"
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@agency.com"
          required
        />

        <PasswordField
          control={control}
          name="password"
          id="login-password"
          label="Password"
          autoComplete="current-password"
          required
          labelAddon={
            <Link to="/forgot-password" className="text-[15px] text-link">
              Forgot password?
            </Link>
          }
        />

        <Button
          type="submit"
          size="lg"
          className="mt-1 w-full"
          disabled={isPending}
        >
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      {/* One click per role for recruiters */}
      <section>
        <h2 className="text-2xl">Look around without a password</h2>
        <ul className="mt-3">
          {DEMO_ROLES.map(({ role, text }) => (
            <li key={role} className="border-t">
              <button
                type="button"
                disabled={isPending}
                onClick={() => signInAs(role)}
                className="flex w-full items-center justify-between gap-5 py-3 text-left disabled:opacity-50"
              >
                <span>
                  <span className="block font-heading text-[21px] capitalize">
                    {role}
                  </span>
                  <span className="text-muted-foreground">{text}</span>
                </span>
                <span className="text-link">Enter</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

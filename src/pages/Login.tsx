import AuthShell from "@/components/layout/AuthShell"
import LoginForm from "@/features/auth/LoginForm"

export default function Login() {
  return (
    <AuthShell title="Sign in">
      <LoginForm />
    </AuthShell>
  )
}

import PageTitle from "@/components/common/PageTitle"
import Logo from "@/components/layout/Logo"
import LoginForm from "@/features/auth/LoginForm"

export default function Login() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      <PageTitle title="Sign in" />
      <div className="relative w-full max-w-[420px]">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/80 p-8 backdrop-blur-sm">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </main>
  )
}

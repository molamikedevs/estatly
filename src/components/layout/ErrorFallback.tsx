import { Button } from "@/components/ui/button"
import { getErrorMessage } from "@/lib/errors"
import type { FallbackProps } from "react-error-boundary"

// This renders outside the router, so navigation uses window.location
export default function ErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps) {
  return (
    <main
      role="alert"
      className="mx-auto min-h-svh max-w-[1440px] px-5 py-7 lg:px-12"
    >
      <p className="font-heading text-[28px] leading-none text-brand">
        Estatly
      </p>
      <h1 className="mt-[18vh] text-4xl leading-tight lg:text-6xl">
        This page could not load
      </h1>
      <p className="mt-4 text-muted-foreground">
        Try again, or go back to the first page.
      </p>

      {/* Technical details for you while developing, never for users */}
      {import.meta.env.DEV && (
        <pre className="mt-6 max-h-40 overflow-auto bg-muted p-4 text-sm text-destructive">
          {getErrorMessage(error)}
        </pre>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={resetErrorBoundary}>Try again</Button>
        <Button
          variant="outline"
          onClick={() => window.location.assign("/dashboard")}
        >
          Go to Today
        </Button>
      </div>
    </main>
  )
}

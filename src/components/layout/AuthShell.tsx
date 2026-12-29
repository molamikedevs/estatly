import PageTitle from "@/components/common/PageTitle"
import type { ReactNode } from "react"
import Logo from "./Logo"

const PHOTO =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=75&auto=format"

// Sign in, forgot password and new password: a photo and a form
export default function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_min(560px,48vw)]">
      <PageTitle title={title} />

      <div className="relative h-56 bg-muted sm:h-72 lg:h-auto">
        <img
          src={PHOTO}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <p className="absolute bottom-0 left-0 bg-background pt-4 pr-6 pl-5 font-heading text-2xl leading-tight lg:py-7 lg:pr-11 lg:pl-12 lg:text-[38px]">
          Every listing, client
          <br />
          and viewing in one place
        </p>
      </div>

      <main className="mx-auto w-full max-w-xl px-5 py-7 sm:px-8 lg:px-16 lg:py-12">
        <Logo className="text-3xl" />
        <h1 className="mt-7 text-[28px] leading-tight lg:mt-10">{title}</h1>
        {description && (
          <p className="mt-2 text-muted-foreground">{description}</p>
        )}
        <div className="mt-5">{children}</div>
      </main>
    </div>
  )
}

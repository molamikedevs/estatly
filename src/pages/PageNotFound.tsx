import PageTitle from "@/components/common/PageTitle"
import Logo from "@/components/layout/Logo"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function PageNotFound() {
  return (
    <main className="mx-auto min-h-svh max-w-[1440px] px-5 py-7 lg:px-12">
      <PageTitle title="Page not found" />
      <Logo />
      <h1 className="mt-[18vh] text-4xl leading-tight lg:text-6xl">
        This page does not exist
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The link may be old, or the listing may have been deleted.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Button asChild>
          <Link to="/dashboard">Go to Today</Link>
        </Button>
        <Link to="/properties" className="text-link">
          See all properties
        </Link>
      </div>
    </main>
  )
}

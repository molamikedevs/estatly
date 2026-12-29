import Loader from "@/components/common/Loader"
import { Suspense, useState } from "react"
import { Outlet } from "react-router-dom"
import MobileBottomNav from "./MobileBottomNav"
import TopNav from "./TopNav"

export default function AppLayout() {
  // An empty box in the top menu. The page on screen puts its main button
  // there with <PageAction>, for example "Add property"
  const [actionBox, setActionBox] = useState<HTMLElement | null>(null)

  return (
    <div className="mx-auto min-h-svh max-w-[1440px]">
      <TopNav actionBoxRef={setActionBox} />

      <main className="px-5 pt-3 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:px-12 lg:pt-8 lg:pb-14">
        <Suspense fallback={<Loader fullScreen={false} />}>
          <Outlet context={actionBox} />
        </Suspense>
      </main>

      <MobileBottomNav />
    </div>
  )
}

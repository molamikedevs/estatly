import type { ReactNode } from "react"
import { createPortal } from "react-dom"
import { useOutletContext } from "react-router-dom"

// Shows a page's main button in the top menu. A portal draws the button in
// another place on screen, but its state stays here, in the page
export default function PageAction({ children }: { children: ReactNode }) {
  const actionBox = useOutletContext<HTMLElement | null>()
  return actionBox && createPortal(children, actionBox)
}

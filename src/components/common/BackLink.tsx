import { Link } from "react-router-dom"

interface BackLinkProps {
  route: string
  label: string
}

export default function BackLink({ route, label }: BackLinkProps) {
  return (
    <Link to={route} className="inline-block text-link">
      {label}
    </Link>
  )
}

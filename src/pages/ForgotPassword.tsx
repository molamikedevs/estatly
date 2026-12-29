import AuthShell from "@/components/layout/AuthShell"
import ForgotPasswordForm from "@/features/auth/ForgotPasswordForm"
import { Link } from "react-router-dom"

export default function ForgotPassword() {
  return (
    <AuthShell
      title="Reset your password"
      description="Enter your work email and we'll send a link to choose a new password."
    >
      <ForgotPasswordForm />
      <Link to="/login" className="mt-6 inline-block text-link">
        Back to sign in
      </Link>
    </AuthShell>
  )
}

import ErrorMessage from "@/components/common/ErrorMessage"
import PageTitle from "@/components/common/PageTitle"
import PageSection from "@/components/form-components/PageSection"
import ThemeSwitch from "@/components/theme/ThemeSwitch"
import { Button } from "@/components/ui/button"
import { useUser } from "@/hooks/useUser"
import PasswordForm from "./PasswordForm"
import ProfileDetailsForm from "./ProfileDetailsForm"
import ProfileHeader from "./ProfileHeader"
import { useLogout } from "./useLogout"

export default function ProfilePage() {
  // Already loaded and cached by ProtectedRoute, so there is no loading state here
  const { user } = useUser()
  const { logout, isPending: isSigningOut } = useLogout()
  const profile = user?.user_profile

  if (!user || !profile) {
    return (
      <ErrorMessage error={new Error("Your profile could not be loaded")} />
    )
  }

  return (
    <>
      <PageTitle title="Profile" />
      <ProfileHeader
        profile={profile}
        email={user.email ?? profile.email}
        memberSince={user.created_at}
      />

      <ProfileDetailsForm profile={profile} />
      <PasswordForm />

      <PageSection title="Appearance" description="Light or dark pages.">
        <ThemeSwitch />
      </PageSection>

      <PageSection
        title="Sign out"
        description="End your session on this device."
      >
        <Button
          variant="outline"
          disabled={isSigningOut}
          onClick={() => logout()}
        >
          {isSigningOut ? "Signing out…" : "Sign out"}
        </Button>
      </PageSection>
    </>
  )
}

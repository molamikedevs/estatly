import ErrorMessage from "@/components/common/ErrorMessage"
import PageTitle from "@/components/common/PageTitle"
import { Skeleton } from "@/components/ui/skeleton"
import { useSettings } from "@/hooks/useSettings"
import SettingsForm from "./SettingsForm"

export default function AgencySettings() {
  const { isLoading, settings, error, refetch } = useSettings()

  return (
    <>
      <PageTitle title="Settings" />
      <h1 className="mb-6 lg:mb-9">Settings for the whole agency</h1>

      {isLoading && <Skeleton className="h-96" />}
      {error && <ErrorMessage error={error} onRetry={() => refetch()} />}
      {settings && <SettingsForm settings={settings} />}
    </>
  )
}

import Photo from "@/components/common/Photo"
import { IMAGE_TYPES } from "@/lib/constants"
import { formatDate, getInitials } from "@/lib/helpers"
import type { UserProfile } from "@/types/database"
import { useRef } from "react"
import { useUploadAvatar } from "./useUploadAvatar"

interface ProfileHeaderProps {
  profile: UserProfile
  email: string
  memberSince?: string
}

export default function ProfileHeader({
  profile,
  email,
  memberSince,
}: ProfileHeaderProps) {
  const { selectFile, isBusy } = useUploadAvatar()
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <header className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mb-11">
      <div className="flex size-28 items-center justify-center bg-muted font-heading text-3xl lg:size-36">
        <Photo src={profile.avatar} fallback={getInitials(profile.full_name)} />
      </div>

      <div className="min-w-0">
        <h1>{profile.full_name}</h1>
        <p className="mt-1 text-muted-foreground">
          <span className="capitalize">{profile.role}</span>, {email}
        </p>
        {memberSince && (
          <p className="text-muted-foreground">
            On the team since {formatDate(memberSince)}
          </p>
        )}
        <button
          type="button"
          disabled={isBusy}
          onClick={() => inputRef.current?.click()}
          className="mt-2 text-link disabled:opacity-50"
        >
          {isBusy ? "Saving the photo…" : "Change photo"}
        </button>
      </div>

      {/* Hidden file picker, opened by the button above */}
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_TYPES.join(",")}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = "" // so picking the same file again still works
          if (file) selectFile(file)
        }}
      />
    </header>
  )
}

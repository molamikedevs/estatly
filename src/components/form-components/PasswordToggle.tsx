export default function PasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      className="absolute inset-y-0 right-0 text-link"
    >
      {visible ? "Hide" : "Show"}
    </button>
  )
}

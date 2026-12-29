import PageTitle from "@/components/common/PageTitle"

interface Props {
  isLoading?: boolean
  count?: number
  title: string
  subText: string
}

export default function PageHeader({
  isLoading,
  count = 0,
  title,
  subText,
}: Props) {
  return (
    <div>
      <PageTitle title={title} />
      <h1 className="text-[32px] leading-tight lg:text-[44px]">{title}</h1>
      <p className="mt-1 text-muted-foreground">
        {subText}
        {!isLoading && count > 0 && (
          <span className="tabular-nums">, {count} in total</span>
        )}
      </p>
    </div>
  )
}

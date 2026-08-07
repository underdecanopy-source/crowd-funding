import type { CampaignStatus } from '@/server/campaigns'

const styles: Record<CampaignStatus, { label: string; className: string }> = {
  active: {
    label: 'Active',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  },
  completed: {
    label: 'Completed',
    className: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  },
  expired: {
    label: 'Ended',
    className: 'bg-neutral-100 text-neutral-600 ring-neutral-500/20',
  },
}

export function StatusBadge({ status }: { status: CampaignStatus }) {
  const { label, className } = styles[status]
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${className}`}
    >
      {label}
    </span>
  )
}


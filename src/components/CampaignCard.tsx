import Link from 'next/link'
import { Star } from 'lucide-react'
import { ProgressBar } from '@/components/ProgressBar'
import { StatusBadge } from '@/components/StatusBadge'
import { formatDollars, timeLeft } from '@/lib/format'
import type { CampaignListRow } from '@/server/campaigns'

export function CampaignCard({ campaign }: { campaign: CampaignListRow }) {
  const left = timeLeft(campaign.endsAt)

  return (
    <Link
      href={`/campaigns/${campaign.id}`}
      className="group border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all bg-white flex flex-col"
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={campaign.imageUrl}
          alt={campaign.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <StatusBadge status={campaign.status} />
        </div>
        {campaign.featured && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-xs font-semibold text-amber-950">
            <Star className="h-3.5 w-3.5 fill-amber-950" />
            Featured
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs font-medium text-emerald-700 uppercase mb-1">
          {campaign.category}
        </div>
        <h2 className="text-lg font-bold mb-1 line-clamp-2 group-hover:text-emerald-700 transition-colors">
          {campaign.title}
        </h2>
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2">{campaign.shortDescription}</p>
        <div className="mt-auto">
          <ProgressBar raisedCents={campaign.raisedCents} goalCents={campaign.goalCents} />
          <div className="flex items-center justify-between mt-3 text-sm">
            <span className="font-semibold">{formatDollars(campaign.raisedCents)} raised</span>
            <span className="text-neutral-500">
              of {formatDollars(campaign.goalCents)} · {campaign.backerCount}{' '}
              {campaign.backerCount === 1 ? 'backer' : 'backers'}
            </span>
          </div>
          {left && campaign.status === 'active' && (
            <p className="text-xs text-neutral-500 mt-2">{left}</p>
          )}
        </div>
      </div>
    </Link>
  )
}


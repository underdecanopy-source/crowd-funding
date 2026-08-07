import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCampaignWithPledges } from '@/server/campaigns'
import { ProgressBar } from '@/components/ProgressBar'
import { StatusBadge } from '@/components/StatusBadge'
import { PledgeForm } from '@/components/PledgeForm'
import { formatDollars, formatDate, timeLeft } from '@/lib/format'

export const dynamic = 'force-dynamic'

export default async function CampaignDetail({
  params,
}: {
  params: Promise<{ campaignId: string }>
}) {
  const { campaignId } = await params
  const id = Number(campaignId)
  if (!Number.isInteger(id)) {
    notFound()
  }

  const result = await getCampaignWithPledges(id)
  if (!result) {
    notFound()
  }

  const { campaign, pledges, raisedCents, status } = result
  const left = timeLeft(campaign.endsAt)
  const percent =
    campaign.goalCents > 0
      ? Math.min(100, Math.round((raisedCents / campaign.goalCents) * 100))
      : 0
  const canPledge = status === 'active'

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <Link href="/" className="inline-block mb-6 text-sm text-neutral-600 hover:text-emerald-700">
        &larr; Back to all campaigns
      </Link>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-[58%]">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 mb-6">
            <img
              src={campaign.imageUrl}
              alt={campaign.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <StatusBadge status={status} />
            </div>
          </div>
          <div className="text-xs font-medium text-emerald-700 uppercase mb-2">
            {campaign.category}
          </div>
          <h1 className="text-3xl font-bold mb-2">{campaign.title}</h1>
          <div className="flex items-center gap-4 text-sm text-neutral-600 mb-6">
            <span>by {campaign.creatorName}</span>
            <span>·</span>
            <span>Created {formatDate(campaign.createdAt)}</span>
          </div>

          {left && status === 'active' && (
            <div className="inline-flex items-center rounded-lg bg-amber-50 text-amber-800 px-3 py-1.5 text-sm font-medium mb-6">
              ⏳ {left}
            </div>
          )}

          <p className="whitespace-pre-line leading-relaxed mb-10">{campaign.description}</p>

          <h2 className="text-xl font-bold mb-4">Backers ({pledges.length})</h2>
          {pledges.length === 0 ? (
            <p className="text-neutral-500">Be the first to back this campaign.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {pledges.map((pledge) => (
                <li key={pledge.id} className="border rounded-xl p-4 bg-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold">{pledge.backerName}</span>
                    <span className="font-semibold text-emerald-700">
                      {formatDollars(pledge.amountCents)}
                    </span>
                  </div>
                  <div className="text-xs text-neutral-400 mb-2">
                    {formatDate(pledge.createdAt)}
                  </div>
                  {pledge.message && <p className="text-sm text-neutral-600">{pledge.message}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="w-full md:w-[42%]">
          <div className="border rounded-2xl p-6 sticky top-6 bg-white">
            <div className="text-2xl font-bold mb-1">{formatDollars(raisedCents)}</div>
            <p className="text-sm text-neutral-600 mb-4">
              raised of {formatDollars(campaign.goalCents)} goal
            </p>
            <ProgressBar raisedCents={raisedCents} goalCents={campaign.goalCents} />
            <div className="flex items-center justify-between mt-3 text-sm text-neutral-600 mb-6">
              <span>
                {pledges.length} {pledges.length === 1 ? 'backer' : 'backers'}
              </span>
              <span>{percent}% funded</span>
            </div>

            {canPledge ? (
              <PledgeForm campaignId={campaign.id} />
            ) : (
              <div className="rounded-xl bg-neutral-50 border p-4 text-center">
                {status === 'completed' ? (
                  <p className="text-sm font-medium text-blue-700">
                    🎉 This campaign reached its funding goal!
                  </p>
                ) : (
                  <p className="text-sm font-medium text-neutral-600">
                    This campaign has ended and is no longer accepting pledges.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}


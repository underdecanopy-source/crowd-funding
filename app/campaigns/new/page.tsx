import { NewCampaignForm } from '@/components/NewCampaignForm'

export const metadata = {
  title: 'Start a campaign — Seedling',
}

export default function NewCampaignPage() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <h1 className="text-2xl font-bold mb-2">Start a campaign</h1>
      <p className="text-neutral-600 mb-8">
        Tell the community what you&apos;re building and how much you need to get there.
      </p>
      <NewCampaignForm />
    </div>
  )
}


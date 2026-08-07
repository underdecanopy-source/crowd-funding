'use client'

import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createCampaignAction } from '@/actions/campaigns'

const CATEGORIES = [
  'Technology',
  'Art',
  'Film',
  'Design',
  'Games',
  'Music',
  'Community',
  'Other',
]

export function NewCampaignForm() {
  const router = useRouter()
  const [imageUrl, setImageUrl] = useState('')
  const [state, formAction, pending] = useActionState(createCampaignAction, {
    error: null,
    campaignId: undefined,
  })

  useEffect(() => {
    if (state.campaignId) {
      router.push(`/campaigns/${state.campaignId}`)
    }
  }, [state.campaignId, router])

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Field label="Campaign title">
        <input name="title" required maxLength={120} className="input" />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Category">
          <select name="category" required className="input">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Funding goal (USD)">
          <input
            name="goalDollars"
            type="number"
            min={1}
            step="1"
            required
            placeholder="5000"
            className="input"
          />
        </Field>
      </div>
      <Field label="Your name">
        <input name="creatorName" required maxLength={120} className="input" />
      </Field>
      <Field label="Campaign deadline" optional>
        <input
          name="endsAt"
          type="date"
          min={new Date().toISOString().split('T')[0]}
          className="input"
        />
      </Field>
      <Field label="Cover image URL" optional>
        <input
          name="imageUrl"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="/placeholder.png"
          className="input"
        />
      </Field>
      {imageUrl && (
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
          <img
            src={imageUrl}
            alt="Campaign cover preview"
            className="w-full h-full object-cover"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = '/placeholder.png'
            }}
          />
        </div>
      )}
      <Field label="Short description">
        <input
          name="shortDescription"
          required
          maxLength={200}
          placeholder="One sentence pitch shown on the campaign card"
          className="input"
        />
      </Field>
      <Field label="Full description">
        <textarea name="description" required rows={6} className="input resize-none" />
      </Field>

      {state.error && <p className="text-red-600 text-sm">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-start px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium disabled:opacity-60 hover:bg-emerald-700 transition-colors"
      >
        {pending ? 'Publishing…' : 'Publish campaign'}
      </button>
    </form>
  )
}

function Field({
  label,
  optional,
  children,
}: {
  label: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">
        {label}
        {optional && <span className="text-neutral-400 font-normal"> (optional)</span>}
      </span>
      {children}
    </label>
  )
}


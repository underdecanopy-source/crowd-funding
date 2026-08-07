'use client'

import { useActionState } from 'react'
import { createPledgeAction } from '@/actions/campaigns'

export function PledgeForm({ campaignId }: { campaignId: number }) {
  const [state, formAction, pending] = useActionState(createPledgeAction, {
    error: null,
    success: false,
  })

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="campaignId" value={campaignId} />
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Your name</span>
        <input name="backerName" required maxLength={120} className="input" />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Pledge amount (USD)</span>
        <input
          name="amountDollars"
          type="number"
          min={1}
          step="1"
          required
          placeholder="25"
          className="input"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">
          Message <span className="text-neutral-400 font-normal">(optional)</span>
        </span>
        <textarea name="message" rows={3} maxLength={500} className="input resize-none" />
      </label>

      {state.error && <p className="text-red-600 text-sm">{state.error}</p>}
      {state.success && (
        <p className="text-emerald-700 text-sm font-medium">
          Thanks for your support! Your pledge was recorded.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium disabled:opacity-60 hover:bg-emerald-700 transition-colors"
      >
        {pending ? 'Processing…' : 'Back this campaign'}
      </button>
    </form>
  )
}

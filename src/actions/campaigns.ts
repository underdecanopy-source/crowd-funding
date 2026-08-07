'use server'

import { z } from 'zod'
import {
  getCampaignWithPledges,
  insertCampaign,
  insertPledge,
} from '@/server/campaigns'

const CreateCampaignSchema = z.object({
  title: z.string().min(3).max(120),
  category: z.string().min(1).max(60),
  creatorName: z.string().min(1).max(120),
  imageUrl: z.string().max(500).optional().default(''),
  shortDescription: z.string().min(1).max(200),
  description: z.string().min(1).max(5000),
  goalDollars: z.number().positive(),
  endsAt: z.string().datetime().optional().nullable(),
})

const CreatePledgeSchema = z.object({
  campaignId: z.number().int().positive(),
  backerName: z.string().min(1).max(120),
  amountDollars: z.number().positive(),
  message: z.string().max(500).optional(),
})

export type CreateCampaignState = {
  error?: string | null
  campaignId?: number
}

export async function createCampaignAction(
  _prevState: CreateCampaignState,
  formData: FormData,
): Promise<CreateCampaignState> {
  const endsAt = formData.get('endsAt')
  const endsAtValue = endsAt ? String(endsAt) : null

  const parsed = CreateCampaignSchema.safeParse({
    title: String(formData.get('title') ?? ''),
    category: String(formData.get('category') ?? ''),
    creatorName: String(formData.get('creatorName') ?? ''),
    imageUrl: String(formData.get('imageUrl') ?? ''),
    shortDescription: String(formData.get('shortDescription') ?? ''),
    description: String(formData.get('description') ?? ''),
    goalDollars: Number(formData.get('goalDollars') ?? 0),
    endsAt: endsAtValue ? new Date(endsAtValue).toISOString() : null,
  })

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? 'Please check your form input.',
    }
  }

  const data = parsed.data
  const campaign = await insertCampaign({
    title: data.title,
    category: data.category,
    creatorName: data.creatorName,
    imageUrl: data.imageUrl || '/placeholder.png',
    shortDescription: data.shortDescription,
    description: data.description,
    goalCents: Math.round(data.goalDollars * 100),
    endsAt: data.endsAt ? new Date(data.endsAt) : null,
  })

  return { error: null, campaignId: campaign.id }
}

export type CreatePledgeState = {
  error?: string | null
  success?: boolean
}

export async function createPledgeAction(
  _prevState: CreatePledgeState,
  formData: FormData,
): Promise<CreatePledgeState> {
  const parsed = CreatePledgeSchema.safeParse({
    campaignId: Number(formData.get('campaignId') ?? 0),
    backerName: String(formData.get('backerName') ?? ''),
    amountDollars: Number(formData.get('amountDollars') ?? 0),
    message: String(formData.get('message') ?? ''),
  })

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? 'Please check your form input.',
    }
  }

  const data = parsed.data
  const result = await getCampaignWithPledges(data.campaignId)
  if (!result) {
    return { error: 'Campaign not found' }
  }
  if (result.status !== 'active') {
    return {
      error:
        result.status === 'completed'
          ? 'This campaign has already reached its funding goal.'
          : 'This campaign has ended and is no longer accepting pledges.',
    }
  }

  await insertPledge({
    campaignId: data.campaignId,
    backerName: data.backerName,
    amountCents: Math.round(data.amountDollars * 100),
    message: data.message ?? '',
  })

  return { error: null, success: true }
}


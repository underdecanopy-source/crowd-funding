import 'server-only'
import { and, asc, desc, eq, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { campaigns, pledges } from "@/db/schema";

export type CampaignStatus = 'active' | 'completed' | 'expired';

export interface CampaignListRow {
  id: number;
  title: string;
  category: string;
  creatorName: string;
  imageUrl: string;
  shortDescription: string;
  goalCents: number;
  endsAt: Date | null;
  featured: boolean;
  createdAt: Date;
  raisedCents: number;
  backerCount: number;
  status: CampaignStatus;
}

export function deriveStatus(
  goalCents: number,
  raisedCents: number,
  endsAt: Date | string | null | undefined,
): CampaignStatus {
  if (goalCents > 0 && raisedCents >= goalCents) return 'completed';
  if (endsAt) {
    const end = typeof endsAt === 'string' ? new Date(endsAt) : endsAt;
    if (!Number.isNaN(end.getTime()) && end.getTime() < Date.now()) return 'expired';
  }
  return 'active';
}

export interface CampaignListOptions {
  search?: string;
  category?: string;
  sort?: 'newest' | 'raised' | 'mostBacked';
  limit?: number;
  offset?: number;
}

export async function listCampaignsWithProgress(options: CampaignListOptions = {}) {
  const {
    search = '',
    category = '',
    sort = 'newest',
    limit = 12,
    offset = 0,
  } = options;

  const conditions = [];
  if (search) {
    const term = `%${search}%`;
    conditions.push(
      or(
        sql`${campaigns.title} ILIKE ${term}`,
        sql`${campaigns.shortDescription} ILIKE ${term}`,
        sql`${campaigns.creatorName} ILIKE ${term}`,
      ),
    );
  }
  if (category) {
    conditions.push(eq(campaigns.category, category));
  }

  const where = conditions.length ? and(...conditions) : undefined;

  const orderBy =
    sort === 'raised'
      ? desc(sql`coalesce(sum(${pledges.amountCents}), 0)`)
      : sort === 'mostBacked'
        ? desc(sql`count(${pledges.id})`)
        : desc(campaigns.createdAt);

  const rows = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      category: campaigns.category,
      creatorName: campaigns.creatorName,
      imageUrl: campaigns.imageUrl,
      shortDescription: campaigns.shortDescription,
      goalCents: campaigns.goalCents,
      endsAt: campaigns.endsAt,
      featured: campaigns.featured,
      createdAt: campaigns.createdAt,
      raisedCents: sql<number>`coalesce(sum(${pledges.amountCents}), 0)`.as("raised_cents"),
      backerCount: sql<number>`count(${pledges.id})`.as("backer_count"),
    })
    .from(campaigns)
    .leftJoin(pledges, eq(pledges.campaignId, campaigns.id))
    .where(where)
    .groupBy(campaigns.id)
    .orderBy(desc(campaigns.featured), orderBy)
    .limit(limit)
    .offset(offset);

  return rows.map((row) => ({
    ...row,
    raisedCents: Number(row.raisedCents),
    backerCount: Number(row.backerCount),
    status: deriveStatus(row.goalCents, Number(row.raisedCents), row.endsAt),
  }));
}

export async function countCampaigns(options: { search?: string; category?: string } = {}) {
  const { search = '', category = '' } = options;
  const conditions = [];
  if (search) {
    const term = `%${search}%`;
    conditions.push(
      or(
        sql`${campaigns.title} ILIKE ${term}`,
        sql`${campaigns.shortDescription} ILIKE ${term}`,
        sql`${campaigns.creatorName} ILIKE ${term}`,
      ),
    );
  }
  if (category) {
    conditions.push(eq(campaigns.category, category));
  }
  const where = conditions.length ? and(...conditions) : undefined;

  const [row] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(campaigns)
    .where(where);

  return row?.count ?? 0;
}

export async function getCampaignWithPledges(campaignId: number) {
  const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, campaignId));
  if (!campaign) return null;

  const campaignPledges = await db
    .select()
    .from(pledges)
    .where(eq(pledges.campaignId, campaignId))
    .orderBy(desc(pledges.createdAt));

  const raisedCents = campaignPledges.reduce((sum, pledge) => sum + pledge.amountCents, 0);
  const status = deriveStatus(campaign.goalCents, raisedCents, campaign.endsAt);

  return { campaign, pledges: campaignPledges, raisedCents, status };
}

export async function getCategories() {
  const rows = await db
    .select({ category: campaigns.category })
    .from(campaigns)
    .groupBy(campaigns.category)
    .orderBy(asc(campaigns.category));
  return rows.map((r) => r.category);
}

export async function getPlatformStats() {
  const [campaignCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(campaigns);

  const [pledgeAgg] = await db
    .select({
      total: sql<number>`coalesce(sum(${pledges.amountCents}), 0)`,
      backers: sql<number>`count(${pledges.id})`,
    })
    .from(pledges);

  const activeRows = await db
    .select({
      id: campaigns.id,
      goalCents: campaigns.goalCents,
      endsAt: campaigns.endsAt,
      raisedCents: sql<number>`coalesce(sum(${pledges.amountCents}), 0)`.as("raised_cents"),
    })
    .from(campaigns)
    .leftJoin(pledges, eq(pledges.campaignId, campaigns.id))
    .groupBy(campaigns.id);

  const activeCampaigns = activeRows.filter((row) => {
    const raised = Number(row.raisedCents);
    const ended = row.endsAt ? row.endsAt.getTime() < Date.now() : false;
    return raised < row.goalCents && !ended;
  }).length;

  return {
    totalCampaigns: campaignCount?.count ?? 0,
    totalRaisedCents: Number(pledgeAgg?.total ?? 0),
    totalBackers: Number(pledgeAgg?.backers ?? 0),
    activeCampaigns,
  };
}

export async function insertCampaign(data: {
  title: string;
  category: string;
  creatorName: string;
  imageUrl: string;
  shortDescription: string;
  description: string;
  goalCents: number;
  endsAt?: Date | null;
}) {
  const [campaign] = await db.insert(campaigns).values(data).returning();
  return campaign;
}

export async function insertPledge(data: {
  campaignId: number;
  backerName: string;
  amountCents: number;
  message: string;
}) {
  const [pledge] = await db.insert(pledges).values(data).returning();
  return pledge;
}


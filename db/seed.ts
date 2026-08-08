import 'dotenv/config'
import { neon } from '@neondatabase/serverless'

/**
 * Seed script — inserts a handful of realistic sample campaigns and pledges.
 *
 * Run with: npm run db:seed
 *
 * NOTE: This seeds directly against the Neon database using the DATABASE_URL
 * from `.env`. It uses the raw `neon()` SQL client (not the drizzle HTTP
 * client) so it runs reliably as a plain Node script.
 */

const connectionString = process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? ''
if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env and add your connection string.')
}

const sql = neon(connectionString)

const now = new Date()
const daysFromNow = (days: number) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

async function main() {
  console.log('Seeding crowdfunding platform...')

  // Only seed if there are no campaigns yet (avoid duplicates on re-run).
  const existing = await sql('select id from campaigns limit 1')
  if (existing.length > 0) {
    console.log('Campaigns already exist — skipping seed.')
    return
  }

  const insertCampaign = async (c: {
    title: string
    category: string
    creatorName: string
    shortDescription: string
    description: string
    goalCents: number
    endsAt: Date | null
    featured: boolean
    createdAt: Date
  }) => {
    const rows = await sql(
      `insert into campaigns
        (title, category, creator_name, image_url, short_description, description, goal_cents, ends_at, featured, created_at)
       values ($1, $2, $3, '/placeholder.png', $4, $5, $6, $7, $8, $9)
       returning id`,
      [c.title, c.category, c.creatorName, c.shortDescription, c.description, c.goalCents, c.endsAt, c.featured, c.createdAt],
    )
    return rows[0].id as number
  }

  const solar = await insertCampaign({
    title: 'Solar Lanterns for Off-Grid Schools',
    category: 'Community',
    creatorName: 'Bright Futures NGO',
    shortDescription: 'Bring clean, reliable lighting to 20 rural schools without electricity.',
    description:
      'Millions of students study in the dark. We are distributing durable solar lanterns to off-grid classrooms so children can learn safely after sunset. Every pledge funds lighting kits, teacher training, and maintenance.',
    goalCents: 2500000,
    endsAt: daysFromNow(30),
    featured: true,
    createdAt: daysAgo(6),
  })

  const tablet = await insertCampaign({
    title: 'Community Garden Toolkit',
    category: 'Design',
    creatorName: 'Rooted Collective',
    shortDescription: 'Open-source plans and starter kits for neighborhood food gardens.',
    description:
      'We are publishing free, tested blueprints for building productive community gardens in underused urban lots. Funds cover printed guides, soil, seeds, and water systems for the first 10 pilot gardens.',
    goalCents: 800000,
    endsAt: daysFromNow(45),
    featured: false,
    createdAt: daysAgo(3),
  })

  const film = await insertCampaign({
    title: 'Independent Documentary: The River Keepers',
    category: 'Film',
    creatorName: 'Lena Marchetti',
    shortDescription: 'A feature-length documentary about communities restoring their rivers.',
    description:
      'Follow three river restoration projects across the globe over one year. Your support funds travel, editing, and a festival run. Backers receive early access and credits in the film.',
    goalCents: 1500000,
    endsAt: daysFromNow(60),
    featured: false,
    createdAt: daysAgo(1),
  })

  // Completed + expired campaigns so the status system is visible.
  const wearable = await insertCampaign({
    title: 'Accessible Gaming Controller',
    category: 'Technology',
    creatorName: 'OpenPlay Labs',
    shortDescription: 'A fully open-source, customizable controller for gamers with limited mobility.',
    description:
      'The controller is built from off-the-shelf parts and configurable in minutes. We already hit our goal and are fulfilling orders to our first 1,000 backers.',
    goalCents: 1000000,
    endsAt: daysAgo(5),
    featured: false,
    createdAt: daysAgo(20),
  })

  const album = await insertCampaign({
    title: 'Neon Bloom — Debut Album',
    category: 'Music',
    creatorName: 'The Nightshades',
    shortDescription: 'A genre-blending debut album recorded in a converted warehouse studio.',
    description:
      'Ten tracks fusing synth, jazz, and lo-fi. Campaign closed successfully — vinyl pre-orders shipping now.',
    goalCents: 500000,
    endsAt: daysAgo(1),
    featured: false,
    createdAt: daysAgo(30),
  })

  // Pledges for the sample campaigns.
  const pledges = [
    { campaignId: solar, backerName: 'Aisha Dean', amountCents: 5000, message: 'Power to the students!' },
    { campaignId: solar, backerName: 'Marcus Webb', amountCents: 12000, message: 'Great cause, keep it up.' },
    { campaignId: solar, backerName: 'Priya Nair', amountCents: 2500, message: '' },
    { campaignId: solar, backerName: 'Tom Okafor', amountCents: 8000, message: 'From Lagos with love.' },
    { campaignId: tablet, backerName: 'Hana Kim', amountCents: 3000, message: 'Can’t wait to use these plans!' },
    { campaignId: tablet, backerName: 'Diego Fuentes', amountCents: 1500, message: '' },
    { campaignId: film, backerName: 'Clara Bennett', amountCents: 10000, message: 'This story needs to be told.' },
    { campaignId: film, backerName: 'Sam Rivera', amountCents: 4000, message: '' },
    // Completed campaign — total equals/exceeds goal.
    { campaignId: wearable, backerName: 'Dev Patel', amountCents: 650000, message: 'Backing the full run!' },
    { campaignId: wearable, backerName: 'Grace Liu', amountCents: 400000, message: 'Amazing project.' },
    // Expired campaign.
    { campaignId: album, backerName: 'Nia Adams', amountCents: 300000, message: 'Vinyl please!' },
    { campaignId: album, backerName: 'Leo Marsh', amountCents: 210000, message: '' },
  ]

  for (const p of pledges) {
    await sql(
      `insert into pledges (campaign_id, backer_name, amount_cents, message)
       values ($1, $2, $3, $4)`,
      [p.campaignId, p.backerName, p.amountCents, p.message],
    )
  }

  console.log('Done. Seeded 5 campaigns and 12 pledges.')
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seeding failed:', err)
    process.exit(1)
  })

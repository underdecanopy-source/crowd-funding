import 'dotenv/config'
import { db } from './index'
import { campaigns, pledges } from './schema'

/**
 * Seed script — inserts a handful of realistic sample campaigns and pledges.
 *
 * Run with: npm run db:seed
 *
 * NOTE: This relies on `dotenv` to load DATABASE_URL from `.env`. The project
 * does not currently depend on `dotenv`, so this script is kept standalone and
 * may be run via Node with the dependency installed, or adapted to use the
 * framework's own env loading. See package.json.
 */

const now = new Date()
const daysFromNow = (days: number) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

async function main() {
  console.log('Seeding crowdfunding platform...')

  // Only seed if there are no campaigns yet (avoid duplicates on re-run).
  const existing = await db.select({ id: campaigns.id }).from(campaigns).limit(1)
  if (existing.length > 0) {
    console.log('Campaigns already exist — skipping seed.')
    return
  }

  const [solar] = await db
    .insert(campaigns)
    .values({
      title: 'Solar Lanterns for Off-Grid Schools',
      category: 'Community',
      creatorName: 'Bright Futures NGO',
      imageUrl: '/placeholder.png',
      shortDescription:
        'Bring clean, reliable lighting to 20 rural schools without electricity.',
      description:
        'Millions of students study in the dark. We are distributing durable solar lanterns to off-grid classrooms so children can learn safely after sunset. Every pledge funds lighting kits, teacher training, and maintenance.',
      goalCents: 2500000,
      endsAt: daysFromNow(30),
      featured: true,
      createdAt: daysAgo(6),
    })
    .returning()

  const [tablet] = await db
    .insert(campaigns)
    .values({
      title: 'Community Garden Toolkit',
      category: 'Design',
      creatorName: 'Rooted Collective',
      imageUrl: '/placeholder.png',
      shortDescription:
        'Open-source plans and starter kits for neighborhood food gardens.',
      description:
        'We are publishing free, tested blueprints for building productive community gardens in underused urban lots. Funds cover printed guides, soil, seeds, and water systems for the first 10 pilot gardens.',
      goalCents: 800000,
      endsAt: daysFromNow(45),
      featured: false,
      createdAt: daysAgo(3),
    })
    .returning()

  const [film] = await db
    .insert(campaigns)
    .values({
      title: 'Independent Documentary: The River Keepers',
      category: 'Film',
      creatorName: 'Lena Marchetti',
      imageUrl: '/placeholder.png',
      shortDescription:
        'A feature-length documentary about communities restoring their rivers.',
      description:
        'Follow three river restoration projects across the globe over one year. Your support funds travel, editing, and a festival run. Backers receive early access and credits in the film.',
      goalCents: 1500000,
      endsAt: daysFromNow(60),
      featured: false,
      createdAt: daysAgo(1),
    })
    .returning()

  // Completed + expired campaigns so the status system is visible.
  const [wearable] = await db
    .insert(campaigns)
    .values({
      title: 'Accessible Gaming Controller',
      category: 'Technology',
      creatorName: 'OpenPlay Labs',
      imageUrl: '/placeholder.png',
      shortDescription:
        'A fully open-source, customizable controller for gamers with limited mobility.',
      description:
        'The controller is built from off-the-shelf parts and configurable in minutes. We already hit our goal and are fulfilling orders to our first 1,000 backers.',
      goalCents: 1000000,
      endsAt: daysAgo(5),
      featured: false,
      createdAt: daysAgo(20),
    })
    .returning()

  const [album] = await db
    .insert(campaigns)
    .values({
      title: "Neon Bloom — Debut Album",
      category: 'Music',
      creatorName: 'The Nightshades',
      imageUrl: '/placeholder.png',
      shortDescription:
        'A genre-blending debut album recorded in a converted warehouse studio.',
      description:
        'Ten tracks fusing synth, jazz, and lo-fi. Campaign closed successfully — vinyl pre-orders shipping now.',
      goalCents: 500000,
      endsAt: daysAgo(1),
      featured: false,
      createdAt: daysAgo(30),
    })
    .returning()

  // Pledges for the sample campaigns.
  await db.insert(pledges).values([
    { campaignId: solar.id, backerName: 'Aisha Dean', amountCents: 5000, message: 'Power to the students!' },
    { campaignId: solar.id, backerName: 'Marcus Webb', amountCents: 12000, message: 'Great cause, keep it up.' },
    { campaignId: solar.id, backerName: 'Priya Nair', amountCents: 2500, message: '' },
    { campaignId: solar.id, backerName: 'Tom Okafor', amountCents: 8000, message: 'From Lagos with love.' },
    { campaignId: tablet.id, backerName: 'Hana Kim', amountCents: 3000, message: 'Can’t wait to use these plans!' },
    { campaignId: tablet.id, backerName: 'Diego Fuentes', amountCents: 1500, message: '' },
    { campaignId: film.id, backerName: 'Clara Bennett', amountCents: 10000, message: 'This story needs to be told.' },
    { campaignId: film.id, backerName: 'Sam Rivera', amountCents: 4000, message: '' },
    // Completed campaign — total equals/exceeds goal.
    { campaignId: wearable.id, backerName: 'Dev Patel', amountCents: 650000, message: 'Backing the full run!' },
    { campaignId: wearable.id, backerName: 'Grace Liu', amountCents: 400000, message: 'Amazing project.' },
    // Expired campaign.
    { campaignId: album.id, backerName: 'Nia Adams', amountCents: 300000, message: 'Vinyl please!' },
    { campaignId: album.id, backerName: 'Leo Marsh', amountCents: 210000, message: '' },
  ])

  console.log('Done. Seeded 5 campaigns and 12 pledges.')
}

main().catch((err) => {
  console.error('Seeding failed:', err)
  process.exit(1)
})

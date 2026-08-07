import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { listCampaignsWithProgress, countCampaigns, getCategories, getPlatformStats } from '@/server/campaigns'
import { CampaignCard } from '@/components/CampaignCard'
import { CampaignFilters } from '@/components/CampaignFilters'
import { formatCompact } from '@/lib/format'

const PAGE_LIMIT = 12

export const dynamic = 'force-dynamic'

export default async function CampaignsIndex({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; sort?: string; page?: string }>
}) {
  const params = await searchParams
  const search = params.search ?? ''
  const category = params.category ?? ''
  const sort = (['newest', 'raised', 'mostBacked'].includes(params.sort ?? '')
    ? params.sort
    : 'newest') as 'newest' | 'raised' | 'mostBacked'
  const page = Math.max(1, Number(params.page ?? '1') || 1)
  const offset = (page - 1) * PAGE_LIMIT

  const [campaigns, total, stats, categories] = await Promise.all([
    listCampaignsWithProgress({ search, category, sort, limit: PAGE_LIMIT, offset }),
    countCampaigns({ search, category }),
    getPlatformStats(),
    getCategories(),
  ])

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT))

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Fund ideas worth backing</h1>
        <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
          Browse active campaigns or start your own in a couple of minutes. Bring your next big
          idea to life.
        </p>
        <div className="flex justify-center gap-4 mt-8">
          <Link
            href="/campaigns/new"
            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
          >
            Start a campaign
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl border border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors"
          >
            Explore campaigns
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <StatCard label="Total raised" value={`${formatCompact(stats.totalRaisedCents)}`} />
        <StatCard label="Active campaigns" value={stats.activeCampaigns.toLocaleString()} />
        <StatCard label="Total campaigns" value={stats.totalCampaigns.toLocaleString()} />
        <StatCard label="Total backers" value={stats.totalBackers.toLocaleString()} />
      </section>

      {/* Filters */}
      <CampaignFilters categories={categories} search={search} category={category} sort={sort} />

      {/* Results */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Campaigns</h2>
          <span className="text-sm text-neutral-500">
            {total} {total === 1 ? 'campaign' : 'campaigns'}
          </span>
        </div>

        {campaigns.length === 0 ? (
          <div className="text-center py-20 border rounded-2xl bg-white">
            <p className="text-neutral-600 mb-4">No campaigns match your filters.</p>
            <Link href="/" className="text-emerald-700 font-medium hover:underline">
              Clear filters
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                search={search}
                category={category}
                sort={sort}
              />
            )}
          </>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border rounded-2xl p-5 text-center">
      <div className="text-2xl font-bold text-emerald-700">{value}</div>
      <div className="text-sm text-neutral-500 mt-1">{label}</div>
    </div>
  )
}

function buildHref(search: string, category: string, sort: string, page: number): string {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (category) params.set('category', category)
  if (sort && sort !== 'newest') params.set('sort', sort)
  if (page > 1) params.set('page', String(page))
  const qs = params.toString()
  return qs ? `/?${qs}` : '/'
}

function Pagination({
  currentPage,
  totalPages,
  search,
  category,
  sort,
}: {
  currentPage: number
  totalPages: number
  search: string
  category: string
  sort: string
}) {
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <Link
        href={buildHref(search, category, sort, currentPage - 1)}
        aria-disabled={currentPage === 1}
        className={`p-2 rounded-lg border border-neutral-300 hover:bg-neutral-100 ${
          currentPage === 1 ? 'opacity-40 pointer-events-none' : ''
        }`}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Link>
      {Array.from({ length: totalPages }).map((_, i) => {
        const p = i + 1
        return (
          <Link
            key={p}
            href={buildHref(search, category, sort, p)}
            className={`w-9 h-9 inline-flex items-center justify-center rounded-lg text-sm font-medium ${
              p === currentPage
                ? 'bg-emerald-600 text-white'
                : 'border border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            {p}
          </Link>
        )
      })}
      <Link
        href={buildHref(search, category, sort, currentPage + 1)}
        aria-disabled={currentPage === totalPages}
        className={`p-2 rounded-lg border border-neutral-300 hover:bg-neutral-100 ${
          currentPage === totalPages ? 'opacity-40 pointer-events-none' : ''
        }`}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  )
}


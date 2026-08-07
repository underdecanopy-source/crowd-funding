'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { Search, Filter } from 'lucide-react'

export function CampaignFilters({
  categories,
  search,
  category,
  sort,
}: {
  categories: string[]
  search: string
  category: string
  sort: string
}) {
  const router = useRouter()
  const [, startTransition] = useTransition()

  const apply = (nextSearch: string, nextCategory: string, nextSort: string) => {
    const params = new URLSearchParams()
    if (nextSearch) params.set('search', nextSearch)
    if (nextCategory) params.set('category', nextCategory)
    if (nextSort && nextSort !== 'newest') params.set('sort', nextSort)
    const qs = params.toString()
    startTransition(() => router.push(qs ? `/?${qs}` : '/'))
  }

  return (
    <section className="mb-8">
      <div className="flex flex-col md:flex-row gap-4 md:items-end">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            apply(String(fd.get('search') ?? ''), category, sort)
          }}
          className="flex-1"
        >
          <label className="block text-sm font-medium mb-1.5">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              name="search"
              defaultValue={search}
              placeholder="Search by title, creator, or description…"
              className="input pl-9 w-full"
            />
          </div>
        </form>
        <div>
          <label className="block text-sm font-medium mb-1.5">Category</label>
          <div className="relative inline-flex items-center">
            <Filter className="absolute left-3 pointer-events-none h-4 w-4 text-neutral-400" />
            <select
              value={category}
              onChange={(e) => apply(search, e.target.value, sort)}
              className="input pl-9 pr-8 py-2"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Sort by</label>
          <select
            value={sort}
            onChange={(e) => apply(search, category, e.target.value)}
            className="input py-2"
          >
            <option value="newest">Newest</option>
            <option value="raised">Most raised</option>
            <option value="mostBacked">Most backed</option>
          </select>
        </div>
      </div>
    </section>
  )
}

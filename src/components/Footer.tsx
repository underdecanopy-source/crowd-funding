import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="text-lg font-bold mb-2">Seedling</div>
          <p className="text-sm text-neutral-600 max-w-xs">
            A community-powered crowdfunding platform where good ideas find the backing they need
            to grow.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3 text-neutral-900">Explore</div>
          <ul className="flex flex-col gap-2 text-sm text-neutral-600">
            <li>
              <Link href="/" className="hover:text-emerald-700">
                All campaigns
              </Link>
            </li>
            <li>
              <Link href="/campaigns/new" className="hover:text-emerald-700">
                Start a campaign
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3 text-neutral-900">About</div>
          <p className="text-sm text-neutral-600">
            Seedling is a full-stack crowdfunding example built with Next.js, React, and Neon
            Postgres — deployed on Vercel.
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className="max-w-6xl mx-auto px-5 py-4 text-xs text-neutral-500">
          © {new Date().getFullYear()} Seedling. All rights reserved.
        </div>
      </div>
    </footer>
  )
}


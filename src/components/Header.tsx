import Link from 'next/link'
import { Sprout } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white">
            <Sprout className="h-5 w-5" />
          </span>
          Seedling
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="text-sm font-medium text-neutral-700 hover:text-emerald-700 transition-colors">
            Explore
          </Link>
          <Link
            href="/campaigns/new"
            className="text-sm font-medium px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            Start a campaign
          </Link>
        </nav>
      </div>
    </header>
  )
}


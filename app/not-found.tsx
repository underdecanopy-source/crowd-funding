import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-16 text-center">
      <h1 className="text-2xl font-bold mb-3">Campaign not found</h1>
      <Link href="/" className="text-emerald-700 font-medium">
        &larr; Back to all campaigns
      </Link>
    </div>
  )
}


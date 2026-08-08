import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-16 text-center">
      <h1 className="text-2xl font-bold mb-3">Page not found</h1>
      <p className="text-neutral-600 mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link href="/" className="text-emerald-700 font-medium">
        &larr; Back to all campaigns
      </Link>
    </div>
  )
}

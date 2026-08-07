'use client'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="max-w-md mx-auto px-5 py-20 text-center" role="alert">
      <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
      <p className="text-neutral-600 mb-6">
        {error.message || 'An unexpected error occurred while rendering this page.'}
      </p>
      <button
        onClick={reset}
        className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
      >
        Try again
      </button>
    </div>
  )
}


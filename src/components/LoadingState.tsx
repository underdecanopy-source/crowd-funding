export function LoadingState() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10" role="status" aria-live="polite">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border rounded-2xl overflow-hidden animate-pulse">
            <div className="w-full aspect-[4/3] bg-neutral-200" />
            <div className="p-5 space-y-3">
              <div className="h-3 w-16 bg-neutral-200 rounded" />
              <div className="h-5 w-3/4 bg-neutral-200 rounded" />
              <div className="h-3 w-full bg-neutral-200 rounded" />
              <div className="h-2 w-full bg-neutral-200 rounded" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading campaigns…</span>
    </div>
  )
}

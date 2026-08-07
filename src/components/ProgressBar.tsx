export function ProgressBar({ raisedCents, goalCents }: { raisedCents: number; goalCents: number }) {
  const percent = goalCents > 0 ? Math.min(100, Math.round((raisedCents / goalCents) * 100)) : 0

  return (
    <div className="w-full h-2 rounded-full bg-neutral-200 overflow-hidden">
      <div
        className="h-full rounded-full bg-emerald-600 transition-all"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

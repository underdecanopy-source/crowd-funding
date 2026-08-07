const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const usdCompactFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

/** Format an integer cent amount as dollars, e.g. 125000 -> "$1,250". */
export function formatDollars(cents: number) {
  return usdFormatter.format(cents / 100)
}

/** Compact currency for hero stats, e.g. 125000 -> "$1.3K". */
export function formatCompact(cents: number) {
  return usdCompactFormatter.format(cents / 100)
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

/** Format a Date / ISO string as e.g. "Aug 6, 2026". */
export function formatDate(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date
  return dateFormatter.format(d)
}

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

/** Format a Date / ISO string as e.g. "Aug 6, 2026, 3:30 PM". */
export function formatDateTime(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date
  return dateTimeFormatter.format(d)
}

export type TimeLeft = {
  totalDays: number
  totalHours: number
  totalMinutes: number
  totalSeconds: number
  isOverdue: boolean
}

/** Compute a human-friendly "time left" summary until a deadline. */
export function getTimeLeft(deadline: Date | string): TimeLeft {
  const end = typeof deadline === 'string' ? new Date(deadline) : deadline
  const ms = end.getTime() - Date.now()
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalDays = Math.floor(totalHours / 24)

  return {
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    isOverdue: ms <= 0,
  }
}

/** Format a remaining-duration into a compact label like "12d 4h left". */
export function timeLeft(deadline: Date | string | null | undefined): string | null {
  if (!deadline) return null
  const t = getTimeLeft(deadline)
  if (t.isOverdue) return 'Ended'
  const { totalDays, totalHours, totalMinutes } = t
  if (totalDays > 0) return `${totalDays}d ${totalHours % 24}h left`
  if (totalHours > 0) return `${totalHours}h ${totalMinutes % 60}m left`
  if (totalMinutes > 0) return `${totalMinutes}m left`
  return 'Ending soon'
}



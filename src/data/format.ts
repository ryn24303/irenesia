export function scoreColor(score: number) {
  if (score < 5) return '#f2776b'
  if (score < 7) return '#ffb74d'
  if (score < 9) return '#81c784'
  return '#4db6ac'
}

const scoreFormat = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 })
export const formatScore = (score: number) => scoreFormat.format(score)

const dateFormat = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})
export const formatDate = (iso: string) => dateFormat.format(new Date(iso))

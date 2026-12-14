const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })

export function formatDate(value: string | null) {
  if (!value) return '—'
  return dateFormat.format(new Date(value.length === 10 ? value + 'T00:00:00' : value))
}

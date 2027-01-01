const compact = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2,
})

export function formatCompact(value) {
  return value == null ? '—' : compact.format(value)
}

export function formatPrice(value) {
  if (value == null) return '—'
  const digits = value < 0.01 ? 6 : value < 1 ? 4 : 2
  return '$' + value.toLocaleString('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  })
}

export function formatChange(value) {
  if (value == null) return '—'
  return (value >= 0 ? '+' : '') + value.toFixed(2) + '%'
}

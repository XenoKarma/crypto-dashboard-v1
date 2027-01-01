export default function Sparkline({ values = [], positive = true }) {
  if (values.length < 2) return <span className="spark-placeholder">—</span>
  const step = Math.max(1, Math.floor(values.length / 36))
  const points = values.filter((_, index) => index % step === 0)
  const min = Math.min(...points)
  const range = Math.max(...points) - min || 1
  const path = points.map((value, index) => {
    const x = (index / (points.length - 1)) * 100
    const y = 27 - ((value - min) / range) * 24
    return (index === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
  }).join(' ')

  return (
    <svg className={'sparkline ' + (positive ? 'positive' : 'negative')} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

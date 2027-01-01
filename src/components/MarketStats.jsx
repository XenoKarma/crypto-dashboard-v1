import { Activity, BarChart3, Bitcoin, Layers3 } from 'lucide-react'
import { formatCompact } from '../lib/format'

export default function MarketStats({ coins }) {
  const cap = coins.reduce((sum, coin) => sum + (coin.market_cap || 0), 0)
  const volume = coins.reduce((sum, coin) => sum + (coin.total_volume || 0), 0)
  const btcCap = coins.find(coin => coin.id === 'bitcoin')?.market_cap || 0
  const stats = [
    { label: 'Tracked market cap', value: coins.length ? formatCompact(cap) : '—', icon: BarChart3, detail: 'Top 20 assets' },
    { label: '24h volume', value: coins.length ? formatCompact(volume) : '—', icon: Activity, detail: 'Tracked assets' },
    { label: 'BTC cap share', value: cap ? (btcCap / cap * 100).toFixed(1) + '%' : '—', icon: Bitcoin, detail: 'Of tracked cap' },
    { label: 'Assets tracked', value: coins.length || '—', icon: Layers3, detail: 'Market database' },
  ]
  return (
    <section className="stats-grid" aria-label="Market statistics">
      {stats.map(({ label, value, icon: Icon, detail }, index) => (
        <div className="stat-panel hud-panel" key={label} style={{ '--order': index }}>
          <div className="stat-top"><span className="stat-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="panel-index">0{index + 1}</span></div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
          <div className="stat-detail">{detail}</div>
        </div>
      ))}
    </section>
  )
}

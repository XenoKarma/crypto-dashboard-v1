import { useState } from 'react'
import { CandlestickChart } from 'lucide-react'
import CryptoChart from './CryptoChart'
import { formatChange, formatPrice } from '../lib/format'

const periods = [{ label: '1D', days: 1 }, { label: '7D', days: 7 }, { label: '30D', days: 30 }]

export default function MarketChartPanel({ coin }) {
  const [days, setDays] = useState(7)
  const positive = (coin?.price_change_percentage_24h ?? 0) >= 0
  return (
    <section className="hud-panel chart-panel" id="chart">
      <div className="section-heading">
        <div className="heading-icon"><CandlestickChart size={19} /></div>
        <div><span className="eyebrow">01 / PRICE FEED</span><h2>Market overview</h2></div>
        <span className="heading-decoration" aria-hidden="true">▰ ▰ ▰</span>
      </div>
      <div className="chart-toolbar">
        <div className="chart-asset">
          {coin && <img className="chart-coin" src={coin.image} alt="" />}
          <div><div className="asset-title">{coin ? coin.name : 'Asset'} <span>/ USD</span></div>
            <div className="chart-price">{formatPrice(coin?.current_price)}
              {coin && <span className={'change-badge ' + (positive ? 'positive' : 'negative')}>{formatChange(coin.price_change_percentage_24h)} <small>24h</small></span>}
            </div>
          </div>
        </div>
        <div className="period-control" aria-label="Chart time range">
          {periods.map(period => <button key={period.days} type="button" aria-pressed={days === period.days} onClick={() => setDays(period.days)}>{period.label}</button>)}
        </div>
      </div>
      <div className="chart-area">
        {coin ? <CryptoChart key={coin.id + ':' + days} coinId={coin.id} days={days} /> : <div className="chart-message">Waiting for market data</div>}
      </div>
      <div className="panel-foot"><span className="tiny-cross">+</span> PRICE HISTORY / {days}D <span className="foot-right">SOURCE: COINGECKO</span></div>
    </section>
  )
}

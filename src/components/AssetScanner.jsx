import { Radar } from 'lucide-react'
import { formatChange, formatPrice } from '../lib/format'
import Sparkline from './Sparkline'

export default function AssetScanner({ coins, selectedId, onSelect }) {
  return (
    <section className="hud-panel scanner-panel">
      <div className="section-heading">
        <div className="heading-icon"><Radar size={19} /></div>
        <div><span className="eyebrow">02 / MONITOR</span><h2>Asset scanner</h2></div>
      </div>
      <div className="scanner-list">
        {coins.slice(0, 5).map(coin => {
          const positive = (coin.price_change_percentage_24h ?? 0) >= 0
          return (
            <button type="button" className={'scanner-row ' + (selectedId === coin.id ? 'selected' : '')} key={coin.id} onClick={() => onSelect(coin.id)} aria-pressed={selectedId === coin.id}>
              <img src={coin.image} alt="" className="coin-icon" />
              <span className="scanner-name"><strong>{coin.name}</strong><small>{coin.symbol.toUpperCase()}</small></span>
              <Sparkline values={coin.sparkline_in_7d?.price} positive={(coin.price_change_percentage_7d_in_currency ?? 0) >= 0} />
              <span className="scanner-price"><strong>{formatPrice(coin.current_price)}</strong><small className={positive ? 'positive' : 'negative'}>{formatChange(coin.price_change_percentage_24h)}</small></span>
            </button>
          )
        })}
        {!coins.length && <p className="empty-state">Waiting for market data.</p>}
      </div>
      <div className="panel-foot"><span className="tiny-cross">+</span> TOP 05 BY MARKET CAP</div>
    </section>
  )
}

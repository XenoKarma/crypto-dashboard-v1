import { ArrowDownUp, Database } from 'lucide-react'
import { formatChange, formatCompact, formatPrice } from '../lib/format'

export default function MarketTable({ coins, selectedId, onSelect, search }) {
  return (
    <section className="hud-panel table-panel" id="markets">
      <div className="table-heading">
        <div className="section-heading">
          <div className="heading-icon"><Database size={19} /></div>
          <div><span className="eyebrow">03 / DATABASE</span><h2>Market assets</h2></div>
        </div>
        <span className="table-count">{coins.length} ASSETS</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Rank</th><th>Asset</th><th>Price</th><th>24h change</th><th>7d change</th><th>Market cap</th><th><span className="sr-only">Select</span></th></tr></thead>
          <tbody>
            {coins.map(coin => (
              <tr key={coin.id} className={selectedId === coin.id ? 'active-row' : ''}>
                <td className="rank">#{coin.market_cap_rank ?? '—'}</td>
                <td><button type="button" className="asset-button" onClick={() => onSelect(coin.id)} aria-pressed={selectedId === coin.id}>
                  <img className="coin-icon" src={coin.image} alt="" />
                  <span><strong>{coin.name}</strong><small>{coin.symbol.toUpperCase()}</small></span>
                </button></td>
                <td className="numeric">{formatPrice(coin.current_price)}</td>
                <td className={'numeric ' + ((coin.price_change_percentage_24h ?? 0) >= 0 ? 'positive' : 'negative')}>{formatChange(coin.price_change_percentage_24h)}</td>
                <td className={'numeric ' + ((coin.price_change_percentage_7d_in_currency ?? 0) >= 0 ? 'positive' : 'negative')}>{formatChange(coin.price_change_percentage_7d_in_currency)}</td>
                <td className="numeric muted">{formatCompact(coin.market_cap)}</td>
                <td><button className="select-asset" type="button" aria-label={'View ' + coin.name + ' chart'} onClick={() => onSelect(coin.id)}><ArrowDownUp size={14} /></button></td>
              </tr>
            ))}
            {!coins.length && <tr><td colSpan={7} className="empty-state">{search ? 'No assets match your search.' : 'No market data available.'}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}

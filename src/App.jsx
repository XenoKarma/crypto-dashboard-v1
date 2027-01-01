import { useMemo, useState } from 'react'
import { MotionConfig, motion as Motion } from 'motion/react'
import { RefreshCw } from 'lucide-react'
import TerminalHeader from './components/TerminalHeader'
import MarketStats from './components/MarketStats'
import MarketChartPanel from './components/MarketChartPanel'
import AssetScanner from './components/AssetScanner'
import MarketTable from './components/MarketTable'
import { useMarket } from './hooks/useMarket'
import './App.css'

function RadarDisplay() {
  return (
    <div className="radar-display" aria-hidden="true">
      <svg viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="53" className="radar-outer" />
        <circle cx="60" cy="60" r="44" className="radar-ticks" />
        <circle cx="60" cy="60" r="33" className="radar-ring" />
        <circle cx="60" cy="60" r="19" className="radar-ring" />
        <path d="M7 60h106M60 7v106" className="radar-ring" />
        <g className="radar-sweep"><path d="M60 60 60 17A43 43 0 0 1 98 40Z" fill="currentColor" opacity=".15" /><path d="M60 60V17" stroke="currentColor" strokeWidth="1.5" /></g>
        <circle cx="60" cy="60" r="3" fill="currentColor" />
        <circle cx="36" cy="42" r="2" fill="currentColor" />
      </svg>
    </div>
  )
}

export default function App() {
  const { coins, loading, error, updatedAt, refresh } = useMarket()
  const [selectedId, setSelectedId] = useState('bitcoin')
  const [search, setSearch] = useState('')
  const selectedCoin = coins.find(coin => coin.id === selectedId) || coins[0]
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return coins.filter(coin => coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query))
  }, [coins, search])

  function viewChart(id) {
    setSelectedId(id)
    document.getElementById('chart')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="terminal-app" id="overview">
        <TerminalHeader search={search} onSearch={setSearch} updatedAt={updatedAt} error={error} />
        <main className="workspace">
          <Motion.section className="command-intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div>
              <div className="intro-kicker"><span className="kicker-line" /> XENOKARMA / MARKET INTELLIGENCE</div>
              <h1>Market command center<span className="title-dot">.</span></h1>
              <p>Monitor the crypto market through a unified terminal.</p>
            </div>
            <div className="intro-tools">
              <RadarDisplay />
              <button className="refresh-button" type="button" onClick={() => refresh(true)} disabled={loading}>
                <RefreshCw size={15} className={loading ? 'spin' : ''} /> {loading ? 'Syncing' : 'Refresh'}
              </button>
            </div>
          </Motion.section>
          {error && <div className="error-banner" role="alert">{error} <button type="button" onClick={() => refresh(true)}>Retry</button></div>}
          <MarketStats coins={coins} />
          <div className="dashboard-grid">
            <MarketChartPanel coin={selectedCoin} />
            <AssetScanner coins={coins} selectedId={selectedCoin?.id} onSelect={setSelectedId} />
          </div>
          <MarketTable coins={filtered} selectedId={selectedCoin?.id} onSelect={viewChart} search={search} />
          <footer className="terminal-footer">
            <span> XENOKARMA <span className="footer-divider">/</span> CRYPTO TERMINAL</span>
            <span>{updatedAt ? 'Last sync ' + updatedAt.toLocaleTimeString() : 'Awaiting connection'}</span>
          </footer>
        </main>
      </div>
    </MotionConfig>
  )
}

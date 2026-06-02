import './App.css'
import { useEffect, useState, useMemo } from "react"
import { getTopCoins } from "./services/coingecko"
import CryptoChart from "./components/CryptoChart"

function App() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCoin, setSelectedCoin] = useState("bitcoin")
  const [search, setSearch] = useState("")

  useEffect(() => {
    getTopCoins(20)
      .then(data => {
        setCoins(data)
        setLoading(false)
      })
      .catch(error => {
        console.error(error)
        setLoading(false)
      })
  }, [])

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  )

  const marketStats = useMemo(() => {
    if (!coins.length) return null
    const totalMarketCap = coins.reduce((s, c) => s + (c.market_cap || 0), 0)
    const btcCap = coins[0]?.market_cap || 0
    const btcDominance = totalMarketCap > 0 ? ((btcCap / totalMarketCap) * 100).toFixed(1) : "0"
    const totalVolume = coins.reduce((s, c) => s + (c.total_volume || 0), 0)
    return { totalMarketCap, btcDominance, totalVolume, activeCoins: coins.length }
  }, [coins])

  const formatLarge = (value) => {
    if (!value) return "$0"
    if (value >= 1e12) return "$" + (value / 1e12).toFixed(2) + "T"
    if (value >= 1e9) return "$" + (value / 1e9).toFixed(2) + "B"
    if (value >= 1e6) return "$" + (value / 1e6).toFixed(2) + "M"
    return "$" + value.toLocaleString()
  }

  const formatPrice = (value) => {
    if (value == null) return "-"
    if (value < 0.01) return "$" + value.toFixed(6)
    if (value < 1) return "$" + value.toFixed(4)
    return "$" + value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="h-14 sm:h-16 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-10 animate-pulse">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-xl sm:rounded-2xl bg-slate-800/30 border border-slate-700/30 p-3 sm:p-5 h-16 sm:h-24" />
            ))}
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-slate-800/20 border border-slate-700/30 p-3 sm:p-6 h-[220px] xs:h-[280px] sm:h-[400px]" />
          <div className="flex gap-3 sm:gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-36 sm:w-44 shrink-0 rounded-xl bg-slate-800/20 border border-slate-700/30 p-3 sm:p-4 h-24 sm:h-28" />
            ))}
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-slate-800/20 border border-slate-700/30 h-64 sm:h-96" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 sm:gap-8 min-w-0">
            <h1 className="text-base sm:text-xl font-bold tracking-tight shrink-0">
              <span className="text-blue-500">Xeno</span>karma
            </h1>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#home" className="text-slate-300 hover:text-white transition-colors">Home</a>
              <a href="#coins" className="text-slate-300 hover:text-white transition-colors">Coins</a>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
            </div>
          </div>
          <div className="relative flex-1 sm:flex-none max-w-[160px] xs:max-w-[200px] sm:max-w-none">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full sm:w-64 pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-10">

        {/* HERO STATS */}
        {marketStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 p-3 sm:p-5 backdrop-blur-sm">
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Market Cap</p>
              <p className="text-sm sm:text-xl md:text-2xl font-bold mt-0.5 sm:mt-1.5">{formatLarge(marketStats.totalMarketCap)}</p>
            </div>
            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 p-3 sm:p-5 backdrop-blur-sm">
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">BTC Dominance</p>
              <p className="text-sm sm:text-xl md:text-2xl font-bold mt-0.5 sm:mt-1.5">{marketStats.btcDominance}%</p>
            </div>
            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 p-3 sm:p-5 backdrop-blur-sm">
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">24h Volume</p>
              <p className="text-sm sm:text-xl md:text-2xl font-bold mt-0.5 sm:mt-1.5">{formatLarge(marketStats.totalVolume)}</p>
            </div>
            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 p-3 sm:p-5 backdrop-blur-sm">
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Active Coins</p>
              <p className="text-sm sm:text-xl md:text-2xl font-bold mt-0.5 sm:mt-1.5">{marketStats.activeCoins}</p>
            </div>
          </div>
        )}

        {/* MAIN CHART */}
        <section>
          <div className="flex items-center justify-between mb-3 sm:mb-5">
            <h2 className="text-sm sm:text-lg font-semibold">Market Overview</h2>
            <div className="flex gap-1.5 sm:gap-2 overflow-x-auto scrollbar-thin pb-1">
              {coins.slice(0, 6).map(coin => (
                <button
                  key={coin.id}
                  onClick={() => setSelectedCoin(coin.id)}
                  className={`shrink-0 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-medium transition-all ${
                    selectedCoin === coin.id
                      ? "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                      : "bg-slate-800/30 text-slate-400 border border-slate-700/30 hover:border-slate-600/50"
                  }`}
                >
                  {coin.symbol.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/20 to-slate-900/20 border border-slate-700/30 p-3 sm:p-6">
            <div className="h-[240px] xs:h-[300px] sm:h-[400px]">
              <CryptoChart coinId={selectedCoin} />
            </div>
          </div>
        </section>

        {/* TRENDING */}
        <section>
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-sm sm:text-lg font-semibold">Trending</h2>
            <span className="hidden sm:inline text-xs text-slate-500">Scroll for more &rarr;</span>
          </div>
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 -mx-4 sm:-mx-6 px-4 sm:px-6 scrollbar-thin">
            {coins.slice(0, 8).map(coin => (
              <div
                key={coin.id}
                onClick={() => setSelectedCoin(coin.id)}
                className={`shrink-0 w-36 sm:w-44 rounded-xl p-3 sm:p-4 border transition-all cursor-pointer ${
                  selectedCoin === coin.id
                    ? "bg-blue-500/10 border-blue-500/30"
                    : "bg-slate-800/20 border-slate-700/30 hover:border-slate-600/50"
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <img src={coin.image} alt={coin.name} className="w-6 sm:w-8 h-6 sm:h-8 rounded-full" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium truncate">{coin.name}</p>
                    <p className="text-[10px] sm:text-xs text-slate-500 uppercase">{coin.symbol}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-base font-bold">{formatPrice(coin.current_price)}</p>
                <p className={`text-[11px] sm:text-sm mt-0.5 ${
                  coin.price_change_percentage_24h >= 0 ? "text-emerald-400" : "text-red-400"
                }`}>
                  {coin.price_change_percentage_24h >= 0 ? "+" : ""}{coin.price_change_percentage_24h?.toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MARKET TABLE */}
        <section>
          <h2 className="text-sm sm:text-lg font-semibold mb-3 sm:mb-4">All Cryptocurrencies</h2>
          <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/20 to-slate-900/20 border border-slate-700/30 overflow-x-auto">
            <table className="w-full min-w-[480px] sm:min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-700/30">
                  <th className="text-left px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">#</th>
                  <th className="text-left px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Coin</th>
                  <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Price</th>
                  <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">24h</th>
                  <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">7d</th>
                  <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Market Cap</th>
                </tr>
              </thead>
              <tbody>
                {filteredCoins.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 sm:px-6 py-8 sm:py-12 text-center text-slate-500 text-xs sm:text-sm">
                      No coins found for &ldquo;{search}&rdquo;
                    </td>
                  </tr>
                ) : (
                  filteredCoins.map((coin, i) => (
                    <tr
                      key={coin.id}
                      onClick={() => setSelectedCoin(coin.id)}
                      className={`border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors cursor-pointer ${
                        selectedCoin === coin.id ? "bg-blue-500/5" : ""
                      }`}
                    >
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-slate-400">{coin.market_cap_rank || i + 1}</td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <img src={coin.image} alt={coin.name} className="w-6 sm:w-8 h-6 sm:h-8 rounded-full" />
                          <div>
                            <p className="text-xs sm:text-sm font-medium leading-tight sm:leading-normal">{coin.name}</p>
                            <p className="text-[10px] sm:text-xs text-slate-500 uppercase leading-tight">{coin.symbol}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-right font-medium">{formatPrice(coin.current_price)}</td>
                      <td className={`px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-right whitespace-nowrap ${
                        coin.price_change_percentage_24h >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}>
                        {coin.price_change_percentage_24h != null
                          ? `${coin.price_change_percentage_24h >= 0 ? "+" : ""}${coin.price_change_percentage_24h.toFixed(2)}%`
                          : "-"}
                      </td>
                      <td className={`px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-right whitespace-nowrap hidden sm:table-cell ${
                        (coin.price_change_percentage_7d_in_currency ?? 0) >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}>
                        {coin.price_change_percentage_7d_in_currency != null
                          ? `${coin.price_change_percentage_7d_in_currency >= 0 ? "+" : ""}${coin.price_change_percentage_7d_in_currency.toFixed(2)}%`
                          : "-"}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-right text-slate-300 whitespace-nowrap">
                        {coin.market_cap != null ? "$" + coin.market_cap.toLocaleString() : "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/50 mt-8 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-slate-500">&copy; {new Date().getFullYear()} Xenokarma. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/XenoKarma" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.724-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.932 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.403c1.018.005 2.042.138 3.003.403 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.241 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.628-5.479 5.922.43.372.814 1.104.814 2.222v3.293c0 .319.218.694.825.576C20.565 21.8 24 17.303 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/andika-purnama-94315b34b/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5C1.11 6 0 4.881 0 3.5S1.11 1 2.5 1c1.37 0 2.48 1.119 2.48 3.5zM.22 8.5h4.56v15H.22v-15zM8.22 8.5h4.37v2.06h.06c.61-1.16 2.11-2.38 4.34-2.38 4.64 0 5.5 3.06 5.5 7.04v8.28h-4.56v-7.34c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.91-2.82 3.88v7.46H8.22v-15z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/andika_purnama1803" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.98.246 2.438.415a4.918 4.918 0 011.737 1.013 4.918 4.918 0 011.012 1.738c.169.459.358 1.269.414 2.438.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.85c-.056 1.17-.246 1.98-.415 2.438a4.924 4.924 0 01-1.013 1.737 4.924 4.924 0 01-1.738 1.012c-.459.169-1.269.358-2.438.414-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.98-.246-2.438-.415a4.918 4.918 0 01-1.737-1.013 4.918 4.918 0 01-1.012-1.738c-.169-.459-.358-1.269-.414-2.438C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.246-1.98.415-2.438a4.918 4.918 0 011.013-1.737 4.918 4.918 0 011.738-1.012c.459-.169 1.269-.358 2.438-.414C8.416 2.175 8.796 2.163 12 2.163z"/>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.406.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.797.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.406 24 22.676V1.325C24 .593 23.406 0 22.675 0z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

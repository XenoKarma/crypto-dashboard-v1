import './App.css'
import { useEffect, useState } from "react"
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading proses data crypto...
      </div>
    )
  }

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      
      {/* NAVBAR */}
      <nav className="bg-gray-800 p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-500">Xenokarma</h1>
          <div className="hidden md:flex space-x-4">
            <a href="#home" className="hover:text-green-400">Home</a>
            <a href="#coins" className="hover:text-green-400">Coins</a>
            <a href="#about" className="hover:text-green-400">About</a>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 flex flex-col md:flex-row gap-6">
        {/* Chart kiri */}
        <div className="md:w-1/3 sticky top-16 z-50 bg-gray-800 p-4 rounded-lg shadow-lg h-96">
          <CryptoChart coinId={selectedCoin} />
        </div>

        {/* Coin grid kanan */}
        <div className="md:w-2/3 overflow-y-auto max-h-[calc(100vh-96px)]" id="coins">
          {/* Search box */}
          <div className="max-w-md mb-4">
            <input
              type="text"
              placeholder="Search coin..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full p-2 rounded-lg text-black bg-gray-200"
            />
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {filteredCoins.map(coin => (
              <li
                key={coin.id}
                onClick={() => setSelectedCoin(coin.id)}
                className={`flex flex-col items-center justify-between p-4 rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200
                  ${
                    selectedCoin === coin.id
                      ? "bg-green-600"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
              >
                <img src={coin.image} alt={coin.name} className="w-12 h-12 mb-2" />
                <span className="font-semibold mb-1 text-center">{coin.name}</span>
                <p className="text-center">${coin.current_price.toLocaleString()}</p>
                <p
                  className={
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </p>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-800 p-6 mt-6 text-center text-amber-100">
        <p className="mb-4">© {new Date().getFullYear()} CryptoDash. All rights reserved.</p>
        <div className="flex justify-center gap-6">
          <a href="https://github.com/XenoKarma" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors">
            {/* SVG GitHub */}
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.724-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.932 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.403c1.018.005 2.042.138 3.003.403 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.241 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.628-5.479 5.922.43.372.814 1.104.814 2.222v3.293c0 .319.218.694.825.576C20.565 21.8 24 17.303 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>

          <a href="https://www.linkedin.com/in/andika-purnama-94315b34b/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
            {/* SVG LinkedIn */}
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5C1.11 6 0 4.881 0 3.5S1.11 1 2.5 1c1.37 0 2.48 1.119 2.48 2.5zM.22 8.5h4.56v15H.22v-15zM8.22 8.5h4.37v2.06h.06c.61-1.16 2.11-2.38 4.34-2.38 4.64 0 5.5 3.06 5.5 7.04v8.28h-4.56v-7.34c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.91-2.82 3.88v7.46H8.22v-15z"/>
            </svg>
          </a>

          <a href="https://www.instagram.com/andika_purnama1803" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
            {/* SVG Instagram */}
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.98.246 2.438.415a4.918 4.918 0 011.737 1.013 4.918 4.918 0 011.012 1.738c.169.459.358 1.269.414 2.438.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.85c-.056 1.17-.246 1.98-.415 2.438a4.924 4.924 0 01-1.013 1.737 4.924 4.924 0 01-1.738 1.012c-.459.169-1.269.358-2.438.414-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.98-.246-2.438-.415a4.918 4.918 0 01-1.737-1.013 4.918 4.918 0 01-1.012-1.738c-.169-.459-.358-1.269-.414-2.438C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.246-1.98.415-2.438a4.918 4.918 0 011.013-1.737 4.918 4.918 0 011.738-1.012c.459-.169 1.269-.358 2.438-.414C8.416 2.175 8.796 2.163 12 2.163z"/>
            </svg>
          </a>

          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.406.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.797.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.406 24 22.676V1.325C24 .593 23.406 0 22.675 0z"/>
            </svg>
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App

const API_URL = 'https://api.coingecko.com/api/v3'
const CACHE_TTL = 60_000

async function request(path, signal) {
  const response = await fetch(API_URL + path, { signal })
  if (!response.ok) {
    throw new Error(response.status === 429
      ? 'Batas permintaan CoinGecko tercapai. Coba lagi sebentar.'
      : 'Data CoinGecko tidak tersedia saat ini.')
  }
  return response.json()
}

export async function getMarketCoins({ signal, force = false } = {}) {
  const key = 'xenokarma:market:v1'
  if (!force) {
    try {
      const cached = JSON.parse(sessionStorage.getItem(key))
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) return cached.data
    } catch {
      // Storage may be unavailable or contain invalid data.
    }
  }
  const data = await request('/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=7d', signal)
  try {
    sessionStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }))
  } catch {
    // The market view still works without session storage.
  }
  return data
}

export function getPriceHistory(coinId, days, signal) {
  return request('/coins/' + encodeURIComponent(coinId) + '/market_chart?vs_currency=usd&days=' + days, signal)
}

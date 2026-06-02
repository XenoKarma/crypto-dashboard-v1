const CACHE_KEY = "crypto_coins"
const CACHE_TTL = 60000

export const getTopCoins = async (perPage = 20) => {
  const cached = sessionStorage.getItem(CACHE_KEY)
  if (cached) {
    const { data, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp < CACHE_TTL) return data
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=1`,
      { signal: controller.signal }
    )
    if (!response.ok) throw new Error("Gagal ambil data coin")
    const data = await response.json()
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }))
    return data
  } finally {
    clearTimeout(timeout)
  }
}

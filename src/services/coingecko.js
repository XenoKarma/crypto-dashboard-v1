// src/services/coingecko.js
export const getTopCoins = async (perPage = 20) => {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=1`
  )
  if (!response.ok) throw new Error("Gagal ambil data coin")
  return response.json()
}

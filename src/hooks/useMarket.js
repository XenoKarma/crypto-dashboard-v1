import { useCallback, useEffect, useRef, useState } from 'react'
import { getMarketCoins } from '../services/coingecko'

export function useMarket() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState(null)
  const active = useRef(null)

  const refresh = useCallback(async (force = false) => {
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    const timeout = setTimeout(() => controller.abort(), 12000)
    setLoading(true)
    setError('')
    try {
      const data = await getMarketCoins({ signal: controller.signal, force })
      if (!controller.signal.aborted) {
        setCoins(data)
        setUpdatedAt(new Date())
      }
    } catch (err) {
      if (active.current === controller) {
        setError(err.name === 'AbortError' ? 'Permintaan melewati batas waktu.' : err.message)
      }
    } finally {
      clearTimeout(timeout)
      if (active.current === controller) setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    return () => {
      const controller = active.current
      active.current = null
      controller?.abort()
    }
  }, [refresh])

  return { coins, loading, error, updatedAt, refresh }
}

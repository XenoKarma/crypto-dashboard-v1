import { useEffect, useMemo, useState } from 'react'
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { getPriceHistory } from '../services/coingecko'
import { formatPrice } from '../lib/format'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler)

export default function CryptoChart({ coinId, days }) {
  const [prices, setPrices] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    let controller
    let timeout
    let pending = false
    let hasPrices = false

    async function loadHistory() {
      if (pending) return
      pending = true
      controller = new AbortController()
      let timedOut = false
      timeout = setTimeout(() => {
        timedOut = true
        controller.abort()
      }, 12000)
      try {
        const data = await getPriceHistory(coinId, days, controller.signal)
        if (!active) return
        if (!data.prices?.length) {
          if (!hasPrices) setError('Riwayat harga belum tersedia.')
        } else {
          hasPrices = true
          setPrices(data.prices)
          setError('')
        }
      } catch (err) {
        if (active && !hasPrices) {
          setError(timedOut ? 'Permintaan grafik melewati batas waktu.' : err.message)
        }
      } finally {
        clearTimeout(timeout)
        pending = false
      }
    }

    loadHistory()
    const interval = setInterval(loadHistory, 60000)
    return () => {
      active = false
      clearInterval(interval)
      controller?.abort()
      clearTimeout(timeout)
    }
  }, [coinId, days])

  const data = useMemo(() => ({
    labels: prices.map(([time]) => new Date(time).toLocaleString('en-US', {
      month: 'short', day: 'numeric', ...(days === 1 ? { hour: '2-digit', minute: '2-digit' } : {}),
    })),
    datasets: [{
      label: 'Price (USD)',
      data: prices.map(([, price]) => price),
      borderColor: '#39e9f5',
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHoverBackgroundColor: '#39e9f5',
      tension: 0.25,
      fill: true,
      backgroundColor: ({ chart }) => {
        const area = chart.chartArea
        if (!area) return 'rgba(57, 233, 245, 0.08)'
        const gradient = chart.ctx.createLinearGradient(0, area.top, 0, area.bottom)
        gradient.addColorStop(0, 'rgba(57, 233, 245, 0.27)')
        gradient.addColorStop(1, 'rgba(57, 233, 245, 0.01)')
        return gradient
      },
    }],
  }), [prices, days])

  if (error) return <div className="chart-message" role="status">{error}</div>
  if (!prices.length) return <div className="chart-message loading-scan" role="status">Loading price history</div>

  return (
    <div className="chart-canvas">
      <Line data={data} options={{
        responsive: true,
        maintainAspectRatio: false,
        animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 650 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#111e29', borderColor: '#286271', borderWidth: 1,
            callbacks: { label: context => formatPrice(context.parsed.y) },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#8196a6', maxTicksLimit: 6, maxRotation: 0, font: { size: 10 } },
          },
          y: {
            position: 'right',
            border: { display: false },
            grid: { color: 'rgba(116, 156, 175, 0.13)' },
            ticks: { color: '#8196a6', maxTicksLimit: 5, font: { size: 10 }, callback: value => formatPrice(Number(value)) },
          },
        },
      }} />
    </div>
  )
}

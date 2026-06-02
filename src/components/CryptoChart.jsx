import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js"
import { Line } from "react-chartjs-2"
import { useEffect, useState } from "react"

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip)

function CryptoChart({ coinId = "bitcoin" }) {
  const [chartData, setChartData] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  useEffect(() => {
    if (!coinId) return

    const fetchChart = () => {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 10000)

      fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`,
        { signal: controller.signal }
      )
        .then(res => res.json())
        .then(data => {
          if (!data.prices) return

          const prices = data.prices.map(item => item[1])
          const labels = data.prices.map(item =>
            new Date(item[0]).toLocaleDateString()
          )

          setChartData({
            labels,
            datasets: [
              {
                label: `${coinId.toUpperCase()} Price (USD)`,
                data: prices,
                borderColor: "#3B82F6",
                backgroundColor: "rgba(59,130,246,0.1)",
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 5,
              },
            ],
          })

          setLastUpdated(new Date().toLocaleTimeString())
        })
        .catch(err => console.error(err))
        .finally(() => clearTimeout(timeout))
    }

    fetchChart()
    const interval = setInterval(fetchChart, 60000)
    return () => clearInterval(interval)
  }, [coinId])

  if (!chartData)
    return <p className="text-slate-400 text-center">Loading chart...</p>

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 min-h-0">
        <Line
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            plugins: {
              tooltip: {
                enabled: true,
                backgroundColor: "#0f172a",
                titleColor: "#f8fafc",
                bodyColor: "#cbd5e1",
                borderColor: "#3B82F6",
                borderWidth: 1,
              },
              legend: { labels: { color: "#94a3b8" } },
            },
            scales: {
              x: { ticks: { color: "#64748b" }, grid: { display: false } },
              y: { ticks: { color: "#64748b" }, grid: { color: "#1e293b" } },
            },
          }}
        />
      </div>

      {lastUpdated && (
        <p className="text-xs sm:text-sm text-slate-500 pt-1.5 text-center">
          Last updated: {lastUpdated}
        </p>
      )}
    </div>
  )
}

export default CryptoChart

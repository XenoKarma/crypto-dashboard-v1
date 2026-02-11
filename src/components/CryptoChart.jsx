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
      fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`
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
                borderColor: "#22c55e",
                backgroundColor: "rgba(34,197,94,0.15)",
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
    }

    fetchChart()
    const interval = setInterval(fetchChart, 60000) // refresh tiap 1 menit
    return () => clearInterval(interval)
  }, [coinId])

  if (!chartData)
    return <p className="text-gray-400 text-center">Loading chart...</p>

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1">
        <Line
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            plugins: {
              tooltip: {
                enabled: true,
                backgroundColor: "#111827",
                titleColor: "#f9fafb",
                bodyColor: "#d1d5db",
                borderColor: "#22c55e",
                borderWidth: 1,
              },
              legend: { labels: { color: "#e5e7eb" } },
            },
            scales: {
              x: { ticks: { color: "#9ca3af" }, grid: { display: false } },
              y: { ticks: { color: "#9ca3af" }, grid: { color: "#374151" } },
            },
          }}
        />
      </div>

      {lastUpdated && (
        <p className="text-sm text-gray-400 mt-2 text-center">
          Last updated: {lastUpdated}
        </p>
      )}
    </div>
  )
}

export default CryptoChart

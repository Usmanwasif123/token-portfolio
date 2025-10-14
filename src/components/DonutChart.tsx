import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function DonutChart({ items }: { items: any[] }) {
  const validItems = items.filter(i => i && i.price && i.holdings)

  const labels = validItems.length ? validItems.map(i => i.symbol?.toUpperCase()) : ['No Data']
  const data = validItems.length ? validItems.map(i => (i.price * (i.holdings || 0))) : [1]
  const colors = ['#06B6D4', '#3B82F6', '#8B5CF6', '#F59E0B', '#10B981', '#F43F5E']

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: validItems.length
          ? colors.slice(0, data.length)
          : ['#2a2a2a'],
        borderWidth: 3,              // White border (like Figma)
        borderColor: '#1E1E1E',      // Match dark background
        borderRadius: 0,             // No rounded corners
        spacing: 0,                  // No gap between slices
      }
    ]
  }

  const options: any = {
    cutout: '65%', // Smaller hole to match Figma
    plugins: {
      tooltip: {
        enabled: true,
        backgroundColor: '#0f1112',
        titleColor: '#fff',
        bodyColor: '#ddd',
        padding: 8,
        cornerRadius: 8,
      },
      legend: { display: false },
    },
    maintainAspectRatio: false,
    layout: {
      padding: 0,
    },
    elements: {
      arc: {
        borderJoinStyle: 'miter', // Keep edges sharp
      },
    },
  }

  return (
    <div className="relative w-full h-full bg-transparent">
      <Doughnut data={chartData} options={options} />
    </div>
  )
}

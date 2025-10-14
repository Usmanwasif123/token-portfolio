import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import DonutChart from './DonutChart'
import { formatCurrency } from '../utils/formatters'

export default function PortfolioCard() {
  const tokens = useSelector((s: RootState) => s.tokens.items)
  const lastUpdated = useSelector((s: RootState) => s.tokens.lastUpdated)

  const total = tokens.reduce((sum, t) => sum + (t.price * (t.holdings || 0)), 0)
  const colors = ['#2DD4BF', '#06B6D4', '#8B5CF6', '#F59E0B', '#EF4444', '#60A5FA']

  return (
    <div className="bg-[#121212] rounded-2xl p-6 mb-6 shadow-lg border border-[#1c1c1c]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        {/* Left Section - Portfolio Info */}
        <div className="w-full md:w-[400px] flex flex-col justify-center md:justify-between md:gap-6 mt-4 md:mt-0">
          <div>
            <div className="text-sm text-gray-400 mb-1">Portfolio Total</div>
            <div className="text-4xl md:text-5xl font-semibold text-white leading-tight md:mb-20">
              {formatCurrency(total)}
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : '—'}
          </div>
        </div>

        {/* Right Section - Donut Chart with Names and Percentages */}
        <div className="w-full md:w-[540px] flex flex-col md:flex-row items-center justify-between gap-10">

          {/* Donut Chart */}
          <div className="flex flex-col items-start md:items-center w-full md:w-auto">
            <div className="text-sm text-gray-400 mb-2 text-left md:text-center">
              Portfolio Total
            </div>
            <div className="flex justify-center w-full">
            <div className="relative w-[148px] h-[148px] md:w-[180px] md:h-[180px]">
              <div className="absolute inset-0 rounded-full bg-[#0f1112] border border-[#1e1e1e] flex items-center justify-center">
                <DonutChart items={tokens} />
              </div>
            </div>
            </div> 
          </div>
          {/* Coin Names and Percentages */}
          {tokens.length > 0 && (
            <div className="flex-1 flex flex-col justify-between md:justify-center w-full">
              {tokens.slice(0, 5).map((t, i) => {
                const color = colors[i % colors.length]
                const value = t.price * (t.holdings || 0)
                const percent = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0'
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between mb-2 last:mb-0"
                  >
                    <span
                      className="text-sm font-medium tracking-wide"
                      style={{ color }}
                    >
                      {t.name ? `${t.name} (${t.symbol.toUpperCase()})` : t.symbol.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-400 pr-4">{percent}%</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
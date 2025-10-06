"use client"

import React from "react"
import { useSelector } from "react-redux"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area } from "recharts"
import type { RootState } from "../app/store"

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
)

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

const ChartSection: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(true)
  const trendsData = useSelector((state: RootState) => state.dashboard.trends)
  const yAxisTicks = [1000, 2000, 3000, 4000, 5000, 6000]

  return (
    <div className="mb-4">
      <div className="bg-white border border-gray-300">
        <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between px-4 py-3">
          <h3 className="text-sm font-semibold text-gray-900">Chart</h3>
          <ChevronDownIcon className={`w-4 h-4 text-gray-500 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="px-4 pb-4 border-t border-gray-300">
            <div className="flex items-center gap-2 mt-3 mb-4">
              <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700">
                <PlusIcon className="w-3 h-3" />
              </button>
              <div className="inline-flex items-center gap-2 px-2 py-1 bg-orange-50 border border-orange-300">
                <div className="w-2 h-2 bg-orange-500" />
                <span className="text-xs text-gray-900">Spend</span>
              </div>
            </div>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendsData} margin={{ top: 10, right: 10, left: 30, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorSpendOrange" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FDBA74" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#FDBA74" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#f3f4f6" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6b7280" }} stroke="#e5e7eb" dy={8} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={() => "$27.42%"}
                    ticks={yAxisTicks}
                    domain={[0, "dataMax + 500"]}
                    tick={{ fontSize: 11, fill: "#6b7280" }}
                    dx={-8}
                  />
                  <Line
                    type="monotone"
                    dataKey="orange"
                    stroke="#F97316"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={false}
                    isAnimationActive={true}
                    animationDuration={400}
                  />
                  <Area type="monotone" dataKey="orange" stroke="none" fillOpacity={1} fill="url(#colorSpendOrange)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChartSection

"use client"

import React from "react"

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

const TotalSummary: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(true)

  const metrics = [
    { label: "Conversions (ROAS)", value: "0.00%", change: "+0.00%", changeColor: "text-green-600" },
    { label: "Conversion (ROAS)", value: "$6,108.89", change: "+27.42%", changeColor: "text-green-600" },
    { label: "Conversion (ROAS)", value: "0.00%", change: "0%", changeColor: "text-gray-500" },
    { label: "Conversions (ROAS)", value: "$2,101", change: "0%", changeColor: "text-orange-500" },
    { label: "Conversions (ROAS)", value: "$2.91", change: "0%", changeColor: "text-orange-500" },
    { label: "Conversions (ROAS)", value: "0", change: "0%", changeColor: "text-gray-500" },
    { label: "Conversions (ROAS)", value: "$0.00", change: "0%", changeColor: "text-gray-500" },
  ]

  return (
    <div className="mb-4">
      <div className="bg-white border border-gray-300">
        <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between px-4 py-3">
          <h3 className="text-sm font-semibold text-gray-900">Total Summary</h3>
          <ChevronDownIcon className={`w-4 h-4 text-gray-500 ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="px-4 pb-4 border-t border-gray-300">
            <div className="flex gap-3 mt-3">
              {metrics.map((metric, index) => (
                <div key={index} className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">{metric.label}</p>
                  <p className="text-base font-semibold text-orange-500 mb-0.5">{metric.value}</p>
                  <p className={`text-xs ${metric.changeColor}`}>{metric.change}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TotalSummary

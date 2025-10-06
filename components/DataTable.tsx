"use client"

import type React from "react"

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

const DataTable: React.FC = () => {
  const keywords = [
    {
      status: "active",
      keyword: "[yeni]",
      cpt: "$1.21",
      type: "Running",
      protection: "Low",
      industryStatus: "Running",
      adGroup: "Competition",
    },
    {
      status: "active",
      keyword: "jello (first new)",
      cpt: "$1.21",
      type: "Running",
      protection: "Low",
      industryStatus: "Running",
      adGroup: "Competition",
    },
    {
      status: "active",
      keyword: "[baba boya]",
      cpt: "$1.21",
      type: "Running",
      protection: "Low",
      industryStatus: "Running",
      adGroup: "Competition",
    },
    {
      status: "active",
      keyword: "[baba shrimp]",
      cpt: "$1.21",
      type: "Running",
      protection: "Low",
      industryStatus: "Running",
      adGroup: "Competition",
    },
  ]

  return (
    <div>
      <div className="bg-white border border-gray-300">
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-300">
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700 border border-gray-400">
              <span className="w-3 h-3 bg-orange-500" />
              Actions
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700">
              Rules
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700">
              Quick Edit
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700">
              Labels
              <ChevronDownIcon className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="px-2 py-1 text-xs text-gray-700">Filters</button>
            <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700 border border-gray-400">
              <span className="w-3 h-3 grid grid-cols-2 gap-0.5">
                <span className="bg-gray-400" />
                <span className="bg-gray-400" />
                <span className="bg-gray-400" />
                <span className="bg-gray-400" />
              </span>
              Columns
            </button>
            <button className="px-2 py-1 text-xs text-gray-700">↓</button>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-b border-gray-300">
          <button className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-white border border-gray-400">
            <span className="text-gray-500">≡</span>
          </button>
          <div className="inline-flex items-center gap-1 px-2 py-1 bg-gray-300">
            <span className="text-xs text-gray-700">Industry status: Running</span>
            <button className="text-gray-500">×</button>
          </div>
          <button className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-700">
            Add Filter
            <PlusIcon className="w-3 h-3" />
          </button>
          <div className="flex-1" />
          <button className="text-xs text-blue-600">Save</button>
          <button className="text-xs text-gray-600">Clear</button>
        </div>

        <div>
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-300">
              <tr>
                <th className="px-4 py-2 text-left">
                  <input type="checkbox" className="border-gray-400" />
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Keyword</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">CPT ad</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Keyword type</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Protection</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Industry status</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Ad group name</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {keywords.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="px-4 py-3">
                    <input type="checkbox" className="border-gray-400" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-2 h-2 bg-orange-500" />
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-900">{item.keyword}</td>
                  <td className="px-4 py-3 text-xs text-gray-900">{item.cpt}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-xs text-gray-700">
                      <span className="w-2 h-2 bg-orange-500" />
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 text-xs bg-red-50 text-red-700 border border-red-300">
                      {item.protection}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-xs text-gray-700">
                      <span className="w-2 h-2 bg-orange-500" />
                      {item.industryStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-900">{item.adGroup}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-2 border-t border-gray-300 text-xs text-gray-600">
          Selected 0 of 4 · <span className="text-blue-600">Remove all 75 keywords</span>
        </div>
      </div>
    </div>
  )
}

export default DataTable

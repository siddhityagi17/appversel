"use client"

import React from "react"

const CalendarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
    />
  </svg>
)

const Header: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState("Keywords")

  const tabs = [
    "Accounts",
    "Apps",
    "Campaigns",
    "Ad groups",
    "Ad group within",
    "Keywords",
    "Search terms",
    "Negative keywords",
    "Ads",
    "CRM",
  ]

  return (
    <header className="mb-4">
      <div className="bg-white border border-gray-300">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300">
          <h1 className="text-base font-semibold text-gray-900">All ad accounts</h1>

          <div className="flex items-center gap-2 px-2 py-1 border border-gray-400 text-sm text-gray-700">
            <CalendarIcon className="w-4 h-4" />
            <span>Jul 5 - Jul 11, 2025</span>
          </div>
        </div>

        <div className="px-4">
          <nav className="flex gap-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 text-sm border-b-2 ${
                  activeTab === tab ? "border-orange-500 text-orange-600" : "border-transparent text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

"use client"

import type React from "react"

const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
)

const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
      d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
    />
  </svg>
)

const HeroSection: React.FC = () => {
  return (
    <div className="mb-4">
      <div className="flex gap-4">
        <div className="w-1/2 bg-white border border-gray-300 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Evaluate performance of your ads on all levels</h2>
          <p className="text-gray-600 mb-4 text-sm">
            Ads Manager is your centralized full-funnel view on Apple Search Ads data and post-install metrics to take
            informed actions & accelerate ROAS.
          </p>

          <div className="flex items-center gap-2 bg-orange-50 border border-orange-300 px-3 py-2">
            <LightbulbIcon className="w-4 h-4 text-orange-500" />
            <span className="text-xs text-gray-700">How to read the metrics</span>
            <button className="ml-auto text-xs text-orange-600">Go to</button>
          </div>
        </div>

        <div className="w-1/2 bg-orange-500 p-6">
          <div className="h-full flex flex-col items-center justify-center">
            <div className="text-white text-center mb-4">
              <p className="text-xs mb-1">A Video Guide</p>
              <h3 className="text-xl font-bold">AppStays and apple and</h3>
            </div>
            <button className="w-12 h-12 bg-white flex items-center justify-center">
              <PlayIcon className="w-6 h-6 text-orange-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

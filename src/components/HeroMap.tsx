"use client"

import { Search, HelpCircle, SlidersHorizontal, Home, UtensilsCrossed, Coffee, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const venues = [
  { id: 1, name: "Burger House", wait: 6, unit: "min", color: "bg-emerald-500", top: "8%", left: "10%" },
  { id: 2, name: "Sky Lounge", wait: 15, unit: "min", color: "bg-orange-400", top: "32%", left: "28%" },
  { id: 3, name: "Sky Lounge", wait: 15, unit: "min", color: "bg-orange-400", top: "55%", left: "5%" },
  { id: 4, name: "Club Nova", wait: "01", unit: "hr", color: "bg-red-500", top: "42%", right: "8%" },
  { id: 5, name: "Club Nova", wait: "01", unit: "hr", color: "bg-red-500", top: "72%", right: "10%" },
]

const filters = [
  { label: "All", icon: Home },
  { label: "Restaurant", icon: UtensilsCrossed },
  { label: "Cafe", icon: Coffee },
  { label: "Events", icon: CalendarDays },
]

export default function HeroMap() {
  const [activeFilter, setActiveFilter] = useState("All")

  return (
    <div className="relative bg-[#e8eaed] overflow-hidden min-h-[420px]">
      {/* Map grid lines SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 500 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="500" height="420" fill="#e8eaed" />
        {/* Roads */}
        <line x1="0" y1="60" x2="500" y2="110" stroke="#d1d5db" strokeWidth="10" />
        <line x1="0" y1="170" x2="500" y2="200" stroke="#d1d5db" strokeWidth="16" />
        <line x1="0" y1="290" x2="500" y2="330" stroke="#d1d5db" strokeWidth="10" />
        <line x1="0" y1="380" x2="500" y2="400" stroke="#d1d5db" strokeWidth="8" />
        <line x1="90" y1="0" x2="70" y2="420" stroke="#d1d5db" strokeWidth="10" />
        <line x1="230" y1="0" x2="200" y2="420" stroke="#d1d5db" strokeWidth="16" />
        <line x1="380" y1="0" x2="360" y2="420" stroke="#d1d5db" strokeWidth="10" />
        {/* Blocks */}
        <rect x="100" y="70" width="110" height="80" rx="4" fill="#d9dce0" />
        <rect x="250" y="40" width="100" height="110" rx="4" fill="#d9dce0" />
        <rect x="30" y="215" width="140" height="70" rx="4" fill="#d9dce0" />
        <rect x="270" y="220" width="80" height="70" rx="4" fill="#d9dce0" />
        <rect x="100" y="345" width="90" height="60" rx="4" fill="#d9dce0" />
        <rect x="370" y="120" width="120" height="90" rx="4" fill="#d9dce0" />
        <rect x="380" y="250" width="110" height="70" rx="4" fill="#d9dce0" />
      </svg>

      {/* UI overlay */}
      <div className="absolute inset-0 flex flex-col">
        {/* Search bar */}
        <div className="mx-5 mt-5 mb-3 flex items-center gap-3 bg-white rounded-full px-4 py-2.5 shadow-sm">
          <Search className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="flex-1 text-sm text-gray-400">Search</span>
          <HelpCircle className="w-5 h-5 text-gray-400" />
          <SlidersHorizontal className="w-5 h-5 text-gray-400" />
        </div>

        {/* Filter pills */}
        <div className="mx-5 mb-4 flex gap-2 flex-wrap">
          {filters.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActiveFilter(label)}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors",
                activeFilter === label
                  ? "bg-sky-400 text-white border-sky-400"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Venue pins */}
        <div className="flex-1 relative">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="absolute flex items-center gap-2"
              style={{
                top: venue.top,
                left: "left" in venue ? venue.left : undefined,
                right: "right" in venue ? venue.right : undefined,
              }}
            >
              <div className={cn("rounded-xl px-2.5 py-1 text-center text-white min-w-[48px]", venue.color)}>
                <div className="text-lg font-bold leading-tight">{venue.wait}</div>
                <div className="text-[10px] opacity-90">{venue.unit}</div>
              </div>
              <div className="relative bg-white rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 shadow-md whitespace-nowrap">
                <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-t-transparent border-b-transparent border-r-white" />
                {venue.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

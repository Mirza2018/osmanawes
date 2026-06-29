"use client";

import {
  Search,
  HelpCircle,
  SlidersHorizontal,
  Home,
  UtensilsCrossed,
  Coffee,
  CalendarDays,
  Building2,
  CalendarRange,
  Badge,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const venues = [
  {
    id: 1,
    name: "Burger House",
    wait: 6,
    unit: "min",
    color: "bg-emerald-500",
    top: "8%",
    left: "10%",
  },
  {
    id: 2,
    name: "Sky Lounge",
    wait: 15,
    unit: "min",
    color: "bg-orange-400",
    top: "32%",
    left: "28%",
  },
  {
    id: 3,
    name: "Sky Lounge",
    wait: 15,
    unit: "min",
    color: "bg-orange-400",
    top: "55%",
    left: "5%",
  },
  {
    id: 4,
    name: "Club Nova",
    wait: "01",
    unit: "hr",
    color: "bg-red-500",
    top: "42%",
    right: "8%",
  },
  {
    id: 5,
    name: "Club Nova",
    wait: "01",
    unit: "hr",
    color: "bg-red-500",
    top: "72%",
    right: "10%",
  },
];

const filters = [
  { label: "All", icon: Home },
  { label: "Restaurant", icon: Building2 },
  { label: "Cafe", icon: Coffee },
  { label: "Events", icon: CalendarRange },
];

export default function HeroMap2() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="relative overflow-hidden min-h-[420px] w-[600px]  mt-20">
      {/* UI overlay */}
      <div className="absolute inset-0 flex flex-col mb-10 pt-10 glass-card ">
        {/* Filter pills */}
        <div className="mx-5 mb-4 flex gap-2 flex-wrap mx-auto ">
          {filters.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActiveFilter(label)}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-bold border transition-colors",
                activeFilter === label
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-300",
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Venue pins */}
        <div className="flex-1 relative  min-w-0">
          {/* {venues.map((venue) => (
            <div
              key={venue.id}
              className="absolute flex items-center "
              style={{
                top: venue.top,
                left: "left" in venue ? venue.left : undefined,
                right: "right" in venue ? venue.right : undefined,
              }}
            >
              <div
                className={cn(
                  "rounded-xl px-2.5 py-1 text-center text-white min-w-[48px]",
                  venue.color,
                )}
              >
                <div className="text-lg font-bold leading-tight">
                  {venue.wait}
                </div>
                <div className="text-[10px] opacity-90">{venue.unit}</div>
              </div>
              <div className="relative bg-white rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 shadow-md whitespace-nowrap">
                <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-t-transparent border-b-transparent border-r-white" />
                {venue.name}
              </div>
            </div>
          ))} */}
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="absolute flex items-center  animate-float shadow-lg rounded-2xl shadow-black/20"
              style={{
                top: venue.top,
                left: "left" in venue ? venue.left : undefined,
                right: "right" in venue ? venue.right : undefined,
              }}
            >
              <div
                className={cn(
                  "bg-emerald-500 text-white text-[13px] font-semibold px-3 py-[5px] rounded-l-2xl flex flex-col items-center",
                  venue.color,
                )}
              >
                <div className="text-lg font-bold leading-tight">
                  {venue.wait}
                </div>
                <div className="text-[10px] opacity-90">{venue.unit}</div>
              </div>
              <div className="relative bg-white text-black text-[13px] font-medium px-4 py-3.5 rounded-r-2xl  pr-6">
                {venue.name}
                <div
                  className="absolute bottom-[-6px] left-[22px] w-6 h-6 bg-white rotate-45 shadow-sm"
                  style={{ clipPath: "polygon(0 100%, 100% 0, 100% 90%)" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


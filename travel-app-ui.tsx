"use client"

import { User, Luggage, Plane, MessageCircle } from "lucide-react"

export default function TravelAppUI() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="w-full max-w-[320px] bg-white rounded-lg overflow-hidden p-4 flex flex-col">
        {/* Header with checkbox */}
        <div className="text-xs text-gray-500 mb-2 flex items-center">
          <input
            type="checkbox"
            className="mr-1.5 h-3 w-3 transition-all duration-200 ease-in-out hover:scale-110 cursor-pointer"
            id="matching"
          />
          <label htmlFor="matching">Matching Neutral</label>
        </div>

        {/* Profile Card */}
        <div className="relative bg-white rounded-3xl shadow-lg p-0 mb-4 transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]">
          {/* User icon in top right */}
          <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 z-10">
            <User className="h-5 w-5" />
          </div>

          {/* Card Content */}
          <div className="p-3 pt-8">
            {/* Profile Image */}
            <div className="rounded-2xl overflow-hidden mb-3">
              <img src="/andrew-profile.png" alt="Profile" className="w-full object-cover aspect-square" />
            </div>

            {/* User Info */}
            <div className="space-y-0.5 pb-2">
              <h2 className="text-xl font-bold">Andrew P.</h2>
              <p className="text-xs text-gray-600">Arrival - Terminal 2 - 3:35pm</p>
              <p className="text-xs text-gray-600">Layover Time - 2hrs 12min</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-6">
          <button className="flex-1 bg-red-400 text-white py-3 rounded-full flex justify-center items-center transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95 hover:bg-red-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="7" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              <line x1="8" y1="21" x2="8" y2="16" />
            </svg>
          </button>
          <button className="flex-1 bg-blue-400 text-white py-3 rounded-full flex justify-center items-center transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95 hover:bg-blue-500">
            <Plane className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white rounded-full shadow-md py-3 px-8 flex justify-between items-center">
          <Luggage className="h-5 w-5 text-gray-500 transition-all duration-200 ease-in-out hover:scale-110 hover:text-gray-700 cursor-pointer" />
          <div className="bg-black rounded-full p-2 transition-all duration-200 ease-in-out hover:scale-110 hover:bg-gray-800 cursor-pointer">
            <Plane className="h-5 w-5 text-white" />
          </div>
          <MessageCircle className="h-5 w-5 text-gray-500 transition-all duration-200 ease-in-out hover:scale-110 hover:text-gray-700 cursor-pointer" />
        </div>
      </div>
    </div>
  )
}

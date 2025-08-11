"use client"

import { useRouter } from "next/navigation"
import { User, Check } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function VerifiedProfilePage() {
  const router = useRouter()

  const handleAccept = () => {
    router.push("/match-success")
  }

  const handleReject = () => {
    router.push("/match-denied")
  }

  return (
    <div className="flex flex-col h-full min-h-[600px]">
      <div className="p-4 flex-1">
        <div className="text-sm text-gray-500 mb-2">iPhone 14 & 15 Pro - 4</div>

        {/* Profile Card with Verified Badge */}
        <div className="relative bg-white rounded-3xl shadow-lg p-0 mb-4">
          {/* User icon in top right */}
          <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 z-10">
            <User className="h-5 w-5" />
          </div>

          {/* Verified Badge */}
          <div className="absolute top-6 left-6 bg-blue-500 rounded-full p-2 z-10">
            <Check className="h-5 w-5 text-white" />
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
          <button
            onClick={handleReject}
            className="flex-1 bg-red-400 text-white py-3 rounded-full flex justify-center items-center transition-all duration-200 hover:scale-105 hover:bg-red-500 active:scale-95"
          >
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
          <button
            onClick={handleAccept}
            className="flex-1 bg-blue-400 text-white py-3 rounded-full flex justify-center items-center transition-all duration-200 hover:scale-105 hover:bg-blue-500 active:scale-95"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

"use client"

import { useRouter } from "next/navigation"
import { User, Plane } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function ProfileUnmatchPage() {
  const router = useRouter()

  const handleUnmatch = () => {
    router.push("/profile")
  }

  const handleMessage = () => {
    router.push("/messages/1")
  }

  return (
    <div className="flex flex-col h-full min-h-[600px]">
      <div className="p-4 flex-1">
        <div className="text-sm text-gray-500 mb-2">Profile - Potential Match</div>

        {/* Profile Card */}
        <div className="relative bg-white rounded-3xl shadow-lg p-0 mb-4">
          {/* User icon in top right */}
          <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 z-10">
            <User className="h-5 w-5" />
          </div>

          {/* Airplane icon in top left */}
          <div className="absolute top-3 left-3 z-10">
            <Plane className="h-5 w-5" />
          </div>

          {/* Card Content */}
          <div className="p-3 pt-12">
            {/* Profile Image with blue border */}
            <div className="rounded-2xl overflow-hidden mb-3 border-4 border-blue-400">
              <img src="/andrew-profile.png" alt="Profile" className="w-full object-cover aspect-square" />
            </div>

            {/* Unmatch Button */}
            <div className="flex justify-center mb-3">
              <button onClick={handleUnmatch} className="bg-red-500 text-white text-sm px-4 py-1 rounded-full">
                Unmatch
              </button>
            </div>

            {/* User Info */}
            <div className="space-y-1 pb-2">
              <h2 className="text-xl font-bold">Andrew P.</h2>
              <p className="text-xs text-gray-600">Arrival - Terminal 2 - 3:35pm</p>
              <p className="text-xs text-gray-600">Layover Time - 2hrs 12min</p>

              <div className="pt-2">
                <p className="text-xs font-medium">Airline Memberships: United Club Gold</p>
                <p className="text-xs mt-1">Interests: Investing, Stocks, Trading, Technology, Crypto, Travelling</p>
                <p className="text-xs italic mt-2">
                  Quote: "Technology is the key to unlocking our potential, transforming the impossible into the
                  achievable, and empowering humanity to shape a better future."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Message Button */}
        <button
          onClick={handleMessage}
          className="w-full bg-blue-400 text-white py-3 rounded-full flex justify-center items-center transition-all duration-200 hover:bg-blue-500 hover:scale-105 active:scale-95"
        >
          Message
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

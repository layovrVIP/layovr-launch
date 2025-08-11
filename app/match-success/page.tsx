"use client"

import { useRouter } from "next/navigation"
import { User, Sparkles, Handshake } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function MatchSuccessPage() {
  const router = useRouter()

  const handleMessage = () => {
    router.push("/messages/1")
  }

  return (
    <div className="flex flex-col h-full min-h-[600px] bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50">
      <div className="p-4 flex-1 relative overflow-hidden">
        {/* Floating sparkles animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <Handshake
              key={i}
              className={`absolute text-blue-300 opacity-60 animate-float`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
              size={16 + Math.random() * 8}
            />
          ))}
        </div>

        <div className="text-sm text-gray-500 mb-2 animate-fade-in">Connection Success</div>

        {/* Profile Card with Success */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-0 mb-4 flex flex-col items-center animate-slide-up border-4 border-blue-200">
          {/* User icon in top right */}
          <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 z-10 shadow-lg">
            <User className="h-5 w-5 text-blue-500" />
          </div>

          {/* Success sparkles */}
          <div className="absolute top-6 left-6 z-10">
            <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
          </div>

          {/* Card Content */}
          <div className="p-3 pt-8 w-full">
            {/* Profile Image with glow effect */}
            <div className="rounded-2xl overflow-hidden mb-3 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-400 rounded-2xl blur-sm opacity-30 animate-pulse"></div>
              <img
                src="/andrew-profile.png"
                alt="Profile"
                className="w-full object-cover aspect-square relative z-10 rounded-2xl"
              />
            </div>

            {/* Match Success Text */}
            <div className="text-center pb-2">
              <div className="animate-fade-in-delay-1">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-blue-500 bg-clip-text text-transparent">
                  Connection Made!
                </h2>
              </div>
              <div className="animate-fade-in-delay-2">
                <p className="text-xl font-semibold">Andrew P.</p>
                <p className="text-lg text-gray-600">Terminal 2</p>
              </div>
            </div>
          </div>

          {/* Message Button */}
          <div className="animate-fade-in-delay-3 pb-6">
            <button
              onClick={handleMessage}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium py-4 px-16 rounded-full transition-all duration-300 hover:from-blue-600 hover:to-purple-700 hover:scale-105 hover:shadow-xl active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Connect</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

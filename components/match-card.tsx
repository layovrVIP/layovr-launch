"use client"

import { forwardRef } from "react"
import { User, Heart, X, CheckCircle } from "lucide-react"
import type { Profile } from "@/data/profiles"

interface MatchCardProps {
  profile: Profile
  showDetails: boolean
  toggleDetails: () => void
  swipeDirection: "left" | "right" | null
  className?: string
}

const MatchCard = forwardRef<HTMLDivElement, MatchCardProps>(
  ({ profile, showDetails, toggleDetails, swipeDirection, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`absolute inset-0 bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-0 transition-all duration-500 ease-out hover:shadow-2xl cursor-pointer animate-card-in border border-gray-200 dark:border-gray-700 ${className}`}
        onClick={toggleDetails}
        style={{ transform: "translateX(0) rotate(0deg)", opacity: 1 }}
      >
        {/* Swipe indicators */}
        {swipeDirection === "right" && (
          <div className="absolute inset-0 bg-green-500 bg-opacity-20 rounded-3xl flex items-center justify-center z-20">
            <Heart className="h-16 w-16 text-green-500 animate-pulse" />
          </div>
        )}
        {swipeDirection === "left" && (
          <div className="absolute inset-0 bg-red-500 bg-opacity-20 rounded-3xl flex items-center justify-center z-20">
            <X className="h-16 w-16 text-red-500 animate-pulse" />
          </div>
        )}

        {/* User icon in top right */}
        <div className="absolute top-3 right-3 bg-white dark:bg-gray-800 rounded-full p-1.5 z-10 shadow-md border border-gray-200 dark:border-gray-700">
          <User className="h-5 w-5 text-blue-500" />
        </div>

        {/* Verified badge if applicable */}
        {profile.verified && (
          <div className="absolute top-3 left-3 bg-blue-500 rounded-full p-1.5 z-10 shadow-md">
            <CheckCircle className="h-5 w-5 text-white" />
          </div>
        )}

        {/* Card Content */}
        <div className="p-3 pt-8 h-full flex flex-col">
          {/* Profile Image */}
          <div className="rounded-2xl overflow-hidden mb-3 flex-1 max-h-[320px] bg-gray-100 dark:bg-gray-700">
            <img
              src={profile.image || "/placeholder.svg?height=320&width=320"}
              alt={profile.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=320&width=320&text=" + encodeURIComponent(profile.name.charAt(0))
              }}
            />
          </div>

          {/* User Info */}
          <div className="space-y-0.5 pb-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{profile.name}</h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Arrival - {profile.terminal} - {profile.arrivalTime}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Layover Time - {profile.layoverTime}</p>

            {showDetails && (
              <div className="mt-3 space-y-2 animate-fade-in max-h-[120px] overflow-y-auto">
                {profile.airline && (
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Airline Memberships: {profile.airline}
                  </p>
                )}
                {profile.interests && (
                  <p className="text-sm text-gray-700 dark:text-gray-300">Interests: {profile.interests.join(", ")}</p>
                )}
                {profile.quote && (
                  <p className="text-sm italic mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-gray-800 dark:text-gray-200">
                    "{profile.quote}"
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  },
)

MatchCard.displayName = "MatchCard"

export default MatchCard

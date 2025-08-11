"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Heart, X, MessageCircle, Settings, MapPin } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import { getProfilesForAirport } from "@/data/profiles"
import MatchCard from "@/components/match-card"
import LoadingState from "@/components/loading-state"
import EmptyState from "@/components/empty-state"
import MatchModal from "@/components/match-modal"
import NotificationToast from "@/components/notification-toast"
import SmartNotification from "@/components/smart-notification"
import ThemeToggle from "@/components/theme-toggle"
import { useSwipe } from "@/hooks/use-swipe"
import { useHaptic } from "@/hooks/use-haptic"
import { useLocation } from "@/hooks/use-location"
import { initializeChatConversation, saveChatConversation } from "@/data/chat-data"

export default function ProfilePage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [matchedProfile, setMatchedProfile] = useState<any>(null)
  const [notifications, setNotifications] = useState<any[]>([])
  const [matches, setMatches] = useState<any[]>([])
  const [rejectedProfiles, setRejectedProfiles] = useState<string[]>([])
  const [cardAnimationKey, setCardAnimationKey] = useState(0)
  const [currentAirport, setCurrentAirport] = useState("YYZ")
  const [profiles, setProfiles] = useState<any[]>([])
  const [showLocationNotification, setShowLocationNotification] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const { triggerHaptic } = useHaptic()
  const { location, loading: locationLoading, getCurrentLocation } = useLocation()

  // Swipe handlers
  const swipeHandlers = useSwipe({
    onSwipeLeft: () => !isAnimating && handleReject(),
    onSwipeRight: () => !isAnimating && handleAccept(),
    onSwipeUp: () => !showDetails && toggleDetails(),
  })

  // Load airport-specific profiles
  useEffect(() => {
    const flightInfo = localStorage.getItem("layovr_flight_info")
    if (flightInfo) {
      const parsed = JSON.parse(flightInfo)
      const airport = parsed.layoverAirport || "YYZ"
      setCurrentAirport(airport)
      setProfiles(getProfilesForAirport(airport))
    } else {
      setProfiles(getProfilesForAirport("YYZ"))
    }

    // Listen for flight info updates
    const handleFlightUpdate = (event: any) => {
      const airport = event.detail.layoverAirport || "YYZ"
      console.log("Profile page received flight update:", airport)
      setCurrentAirport(airport)
      setProfiles(getProfilesForAirport(airport))
      setCurrentIndex(0)
      setCardAnimationKey((prev) => prev + 1)
    }

    window.addEventListener("flightInfoUpdated", handleFlightUpdate)
    return () => window.removeEventListener("flightInfoUpdated", handleFlightUpdate)
  }, [])

  // Auto-detect location on mount
  useEffect(() => {
    const hasAskedLocation = localStorage.getItem("layovr_location_asked")
    if (!hasAskedLocation) {
      setShowLocationNotification(true)
      localStorage.setItem("layovr_location_asked", "true")
    }
  }, [])

  // Handle location detection
  useEffect(() => {
    if (location?.airport && location.airport !== currentAirport) {
      // Auto-update flight info with detected airport
      const flightInfo = JSON.parse(localStorage.getItem("layovr_flight_info") || "{}")
      const updatedFlightInfo = {
        ...flightInfo,
        layoverAirport: location.airport,
      }
      localStorage.setItem("layovr_flight_info", JSON.stringify(updatedFlightInfo))

      // Trigger update
      window.dispatchEvent(
        new CustomEvent("flightInfoUpdated", {
          detail: updatedFlightInfo,
        }),
      )
    }
  }, [location, currentAirport])

  // Load saved state on component mount
  useEffect(() => {
    const savedIndex = localStorage.getItem(`layovr_current_index_${currentAirport}`)
    const savedMatches = localStorage.getItem("layovr_matches")
    const savedRejected = localStorage.getItem(`layovr_rejected_${currentAirport}`)

    if (savedIndex) {
      setCurrentIndex(Number.parseInt(savedIndex))
    }
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches))
    }
    if (savedRejected) {
      setRejectedProfiles(JSON.parse(savedRejected))
    }
  }, [currentAirport])

  // Save state whenever it changes
  useEffect(() => {
    localStorage.setItem(`layovr_current_index_${currentAirport}`, currentIndex.toString())
  }, [currentIndex, currentAirport])

  useEffect(() => {
    localStorage.setItem("layovr_matches", JSON.stringify(matches))
  }, [matches])

  useEffect(() => {
    localStorage.setItem(`layovr_rejected_${currentAirport}`, JSON.stringify(rejectedProfiles))
  }, [rejectedProfiles, currentAirport])

  const currentProfile = profiles[currentIndex]
  const nextProfile = profiles[currentIndex + 1]
  const hasMoreProfiles = currentIndex < profiles.length - 1

  const addNotification = (notification: any) => {
    setNotifications((prev) => [notification, ...prev])
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id))
    }, 4000)
  }

  const handleAccept = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setSwipeDirection("right")
    triggerHaptic("success")

    // Animate card to the right
    if (cardRef.current) {
      cardRef.current.style.transform = "translateX(120%) rotate(20deg)"
      cardRef.current.style.opacity = "0"
    }

    setTimeout(() => {
      // Add to matches
      const newMatch = {
        ...currentProfile,
        matchedAt: new Date().toISOString(),
        lastMessage: "You matched! Say hello 👋",
        lastMessageTime: "Just now",
        unread: true,
      }
      setMatches((prev) => [newMatch, ...prev])

      // Create individual chat conversation
      const conversation = initializeChatConversation(currentProfile)
      saveChatConversation(conversation)

      // Show match modal
      setMatchedProfile(currentProfile)

      if (hasMoreProfiles) {
        // Show loading state occasionally
        if (Math.random() > 0.7) {
          setIsLoading(true)
          setTimeout(() => {
            setIsLoading(false)
            setCurrentIndex(currentIndex + 1)
            setCardAnimationKey((prev) => prev + 1)
            setIsAnimating(false)
            setSwipeDirection(null)
            setTimeout(() => setShowMatchModal(true), 100)
          }, 1000)
        } else {
          setCurrentIndex(currentIndex + 1)
          setCardAnimationKey((prev) => prev + 1)
          setIsAnimating(false)
          setSwipeDirection(null)
          setTimeout(() => setShowMatchModal(true), 100)
        }
      } else {
        setIsAnimating(false)
        setSwipeDirection(null)
        setShowMatchModal(true)
      }
    }, 600)
  }

  const handleReject = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setSwipeDirection("left")
    triggerHaptic("light")

    // Animate card to the left
    if (cardRef.current) {
      cardRef.current.style.transform = "translateX(-120%) rotate(-20deg)"
      cardRef.current.style.opacity = "0"
    }

    setTimeout(() => {
      // Add to rejected profiles
      setRejectedProfiles((prev) => [...prev, currentProfile.id])

      if (hasMoreProfiles) {
        setCurrentIndex(currentIndex + 1)
        setCardAnimationKey((prev) => prev + 1)

        setTimeout(() => {
          setIsAnimating(false)
          setSwipeDirection(null)
        }, 100)
      } else {
        setIsAnimating(false)
        setSwipeDirection(null)
      }
    }, 600)
  }

  const toggleDetails = () => {
    setShowDetails(!showDetails)
    triggerHaptic("selection")
  }

  // Reset card position when profile changes
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = "translateX(0) rotate(0deg)"
      cardRef.current.style.opacity = "1"
    }
  }, [currentIndex])

  if (isLoading) {
    return <LoadingState />
  }

  if (!currentProfile) {
    return <EmptyState />
  }

  return (
    <div className="flex flex-col h-full max-h-[805px] overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative">
      {/* Smart Notifications */}
      {showLocationNotification && (
        <SmartNotification
          type="location"
          title="Auto-detect Airport"
          message="Allow location access to automatically detect your current airport"
          action={() => {
            getCurrentLocation()
            setShowLocationNotification(false)
          }}
          actionLabel="Enable"
        />
      )}

      {/* Notification Toasts */}
      <div className="fixed top-[60px] left-1/2 transform -translate-x-1/2 z-50 space-y-2">
        {notifications.map((notification) => (
          <NotificationToast key={notification.id} notification={notification} />
        ))}
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-center justify-between mb-3 flex-shrink-0">
            <div className="text-sm text-gray-500 dark:text-gray-400 animate-fade-in">
              {showDetails ? "Profile - Potential Match" : `Professional Networking - ${currentAirport}`}
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              {location && (
                <div className="bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-md border border-gray-200 dark:border-gray-700">
                  <MapPin className="h-4 w-4 text-green-500" />
                </div>
              )}
              <button
                onClick={() => router.push("/flight-info")}
                className="bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-md hover:scale-105 transition-transform border border-gray-200 dark:border-gray-700"
              >
                <Settings className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              </button>
              {matches.length > 0 && (
                <div className="relative cursor-pointer" onClick={() => router.push("/messages")}>
                  <MessageCircle className="h-5 w-5 text-blue-500" />
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{matches.filter((m) => m.unread).length}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Profile Card Stack */}
          <div className="relative mb-4 flex-1 max-h-[480px]" {...swipeHandlers}>
            {/* Third card (furthest back) */}
            {profiles[currentIndex + 2] && (
              <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-3xl shadow-md transform translate-y-4 scale-90 opacity-30 z-10 border border-gray-200 dark:border-gray-700"></div>
            )}

            {/* Second card (middle) */}
            {nextProfile && (
              <div
                className="absolute inset-0 bg-white dark:bg-gray-800 rounded-3xl shadow-lg transform translate-y-2 scale-95 opacity-60 z-20 transition-all duration-500 ease-out border border-gray-200 dark:border-gray-700"
                key={`next-${currentIndex}`}
                style={{
                  visibility: isAnimating ? "hidden" : "visible",
                  transitionDelay: isAnimating ? "0ms" : "300ms",
                }}
              >
                <div className="p-3 pt-8">
                  <div className="rounded-2xl overflow-hidden mb-3">
                    <img
                      src={nextProfile.image || "/placeholder.svg?height=300&width=300"}
                      alt={nextProfile.name}
                      className="w-full object-cover aspect-square"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src =
                          "/placeholder.svg?height=300&width=300&text=" + encodeURIComponent(nextProfile.name.charAt(0))
                      }}
                    />
                  </div>
                  <div className="space-y-0.5 pb-2">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{nextProfile.name}</h2>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Arrival - {nextProfile.terminal} - {nextProfile.arrivalTime}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Main Profile Card (front) */}
            <MatchCard
              ref={cardRef}
              profile={currentProfile}
              showDetails={showDetails}
              toggleDetails={toggleDetails}
              swipeDirection={swipeDirection}
              key={`main-${cardAnimationKey}`}
              className="z-30"
            />
          </div>

          {/* Swipe Hint */}
          <div className="text-center mb-2 flex-shrink-0">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Swipe left to pass • Swipe right to connect • Swipe up for details
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 px-4 flex-shrink-0">
            <button
              onClick={handleReject}
              disabled={isAnimating}
              className="flex-1 bg-gradient-to-r from-red-400 to-red-500 text-white py-4 rounded-full flex justify-center items-center transition-all duration-300 hover:from-red-500 hover:to-red-600 hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-50 group min-h-[56px]"
            >
              <X className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90" />
            </button>
            <button
              onClick={handleAccept}
              disabled={isAnimating}
              className="flex-1 bg-gradient-to-r from-blue-400 to-blue-500 text-white py-4 rounded-full flex justify-center items-center transition-all duration-300 hover:from-blue-500 hover:to-blue-600 hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-50 group min-h-[56px]"
            >
              <Heart className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
            </button>
          </div>
        </div>
      </div>

      {/* Match Modal */}
      {showMatchModal && matchedProfile && (
        <MatchModal
          profile={matchedProfile}
          onClose={() => setShowMatchModal(false)}
          onMessage={() => {
            setShowMatchModal(false)
            router.push("/messages")
          }}
        />
      )}

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav />
      </div>
    </div>
  )
}

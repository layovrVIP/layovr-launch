"use client"

import { useRouter, usePathname } from "next/navigation"
import { Heart, MessageCircle, MapPin, User } from "lucide-react"
import { useHaptic } from "@/hooks/use-haptic"

interface BottomNavProps {
  activeTab?: string
}

export default function BottomNav({ activeTab }: BottomNavProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { triggerHaptic } = useHaptic()

  const isActive = (tab: string) => {
    if (activeTab) return activeTab === tab
    if (tab === "profile") return pathname.includes("profile") && !pathname.includes("user-profile")
    if (tab === "messages") return pathname.includes("messages")
    if (tab === "airport") return pathname.includes("airport") || pathname.includes("deals") || pathname.includes("map")
    if (tab === "user")
      return pathname.includes("user-profile") || pathname.includes("notifications") || pathname.includes("flight-info")
    return false
  }

  const handleNavigation = (path: string) => {
    triggerHaptic("selection")
    router.push(path)
  }

  const navItems = [
    { id: "profile", icon: Heart, path: "/profile", label: "Match" },
    { id: "messages", icon: MessageCircle, path: "/messages", label: "Messages" },
    { id: "airport", icon: MapPin, path: "/airport", label: "Airport" },
    { id: "user", icon: User, path: "/user-profile", label: "Profile" },
  ]

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-card rounded-t-3xl shadow-2xl py-4 px-6 border-t">
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.id)

          return (
            <div
              key={item.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-110 relative min-h-[44px] min-w-[44px] flex items-center justify-center ${
                active ? "bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-2 shadow-lg" : ""
              }`}
              onClick={() => handleNavigation(item.path)}
            >
              <Icon
                className={`h-6 w-6 transition-colors duration-300 ${
                  active
                    ? "text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              />

              {/* Active indicator */}
              {active && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full animate-pulse"></div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

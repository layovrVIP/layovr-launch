"use client"

import { useState, useEffect } from "react"
import { Bell, X, MapPin, Users, MessageCircle } from "lucide-react"
import { useHaptic } from "@/hooks/use-haptic"

interface SmartNotificationProps {
  type: "location" | "match" | "message" | "flight"
  title: string
  message: string
  action?: () => void
  actionLabel?: string
  duration?: number
}

export default function SmartNotification({
  type,
  title,
  message,
  action,
  actionLabel = "View",
  duration = 5000,
}: SmartNotificationProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [progress, setProgress] = useState(100)
  const { triggerHaptic } = useHaptic()

  useEffect(() => {
    triggerHaptic("light")

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev - 100 / (duration / 100)
        if (newProgress <= 0) {
          setIsVisible(false)
          return 0
        }
        return newProgress
      })
    }, 100)

    const timeout = setTimeout(() => {
      setIsVisible(false)
    }, duration)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [duration, triggerHaptic])

  const getIcon = () => {
    switch (type) {
      case "location":
        return <MapPin className="h-5 w-5 text-blue-500" />
      case "match":
        return <Users className="h-5 w-5 text-green-500" />
      case "message":
        return <MessageCircle className="h-5 w-5 text-blue-500" />
      case "flight":
        return <Bell className="h-5 w-5 text-orange-500" />
    }
  }

  const getBackgroundColor = () => {
    switch (type) {
      case "location":
        return "from-blue-500 to-blue-600"
      case "match":
        return "from-green-500 to-green-600"
      case "message":
        return "from-blue-500 to-blue-600"
      case "flight":
        return "from-orange-500 to-orange-600"
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed top-[60px] left-1/2 transform -translate-x-1/2 z-50 animate-slide-down w-full max-w-[361px] px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 mx-auto border border-gray-200 dark:border-gray-700">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 rounded-t-2xl overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getBackgroundColor()} transition-all duration-100 ease-linear`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{message}</p>

            {action && (
              <button
                onClick={() => {
                  action()
                  triggerHaptic("success")
                  setIsVisible(false)
                }}
                className={`mt-2 px-3 py-1 bg-gradient-to-r ${getBackgroundColor()} text-white text-xs rounded-full hover:scale-105 transition-transform`}
              >
                {actionLabel}
              </button>
            )}
          </div>

          <button
            onClick={() => {
              setIsVisible(false)
              triggerHaptic("light")
            }}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

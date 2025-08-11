"use client"

import { Users, MessageCircle, Bell } from "lucide-react"

interface NotificationToastProps {
  notification: {
    id: number
    type: string
    title: string
    message: string
    avatar?: string
  }
}

export default function NotificationToast({ notification }: NotificationToastProps) {
  const getIcon = () => {
    switch (notification.type) {
      case "connection":
        return <Users className="h-4 w-4 text-blue-500" />
      case "message":
        return <MessageCircle className="h-4 w-4 text-blue-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-3 flex items-center space-x-3 max-w-xs animate-slide-down border border-gray-100">
      {notification.avatar ? (
        <img
          src={notification.avatar || "/placeholder.svg"}
          alt=""
          className="h-10 w-10 rounded-full border-2 border-blue-200"
        />
      ) : (
        <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">{getIcon()}</div>
      )}
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{notification.title}</p>
        <p className="text-xs text-gray-600 truncate">{notification.message}</p>
      </div>
    </div>
  )
}

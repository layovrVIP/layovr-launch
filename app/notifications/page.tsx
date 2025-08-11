"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Bell, Users, MessageCircle, Plane, User, X } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

interface Notification {
  id: number
  type: "connection" | "message" | "flight" | "deal"
  title: string
  message: string
  time: string
  read: boolean
  avatar?: string
}

export default function NotificationsPage() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "connection",
      title: "New Connection!",
      message: "You and Andrew P. connected at YYZ Terminal 2",
      time: "2 min ago",
      read: false,
      avatar: "/andrew-profile.png",
    },
    {
      id: 2,
      type: "message",
      title: "New Message",
      message: "Andrew P.: Dope well then let's get some drinks...",
      time: "5 min ago",
      read: false,
      avatar: "/andrew-profile.png",
    },
    {
      id: 3,
      type: "flight",
      title: "Flight Update",
      message: "Your flight AC123 is on time - Gate B12",
      time: "15 min ago",
      read: true,
    },
    {
      id: 4,
      type: "deal",
      title: "Airport Deal",
      message: "25% off at Frontera Grill - Terminal 2",
      time: "1 hour ago",
      read: true,
    },
    {
      id: 5,
      type: "connection",
      title: "New Connection!",
      message: "You and Sarah M. connected at YYZ Terminal 1",
      time: "2 hours ago",
      read: true,
      avatar: "/sarah-profile.png",
    },
  ])

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "connection":
        return <Users className="h-5 w-5 text-blue-500" />
      case "message":
        return <MessageCircle className="h-5 w-5 text-blue-500" />
      case "flight":
        return <Plane className="h-5 w-5 text-green-500" />
      case "deal":
        return <Bell className="h-5 w-5 text-orange-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between animate-slide-down">
          <div>
            <h1 className="text-xl font-semibold">Notifications</h1>
            {unreadCount > 0 && <p className="text-sm text-gray-500">{unreadCount} unread</p>}
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-md border border-gray-200 dark:border-gray-700">
            <User className="h-5 w-5 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-[120px]">
          {/* Notifications List */}
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <div
                key={notification.id}
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 transition-all duration-300 hover:shadow-md hover:scale-[1.01] cursor-pointer animate-fade-in border border-gray-100 dark:border-gray-700 ${
                  !notification.read ? "border-l-4 border-blue-500" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {/* Icon or Avatar */}
                    <div className="flex-shrink-0">
                      {notification.avatar ? (
                        <img
                          src={notification.avatar || "/placeholder.svg?height=40&width=40"}
                          alt=""
                          className="h-10 w-10 rounded-full border-2 border-gray-100 dark:border-gray-700 object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src =
                              "/placeholder.svg?height=40&width=40&text=" +
                              encodeURIComponent(notification.title.charAt(0))
                          }}
                        />
                      ) : (
                        <div className="h-10 w-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                          {getIcon(notification.type)}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h3
                          className={`font-medium text-sm ${!notification.read ? "text-black dark:text-white" : "text-gray-700 dark:text-gray-300"}`}
                        >
                          {notification.title}
                        </h3>
                        {!notification.read && <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{notification.time}</p>
                    </div>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteNotification(notification.id)
                    }}
                    className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors duration-200 flex-shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {notifications.length === 0 && (
            <div className="text-center py-12 animate-fade-in">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No notifications yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="notifications" />
      </div>
    </div>
  )
}

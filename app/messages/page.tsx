"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Search, Send } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import MessagePreview from "@/components/message-preview"
import { getAllConversations } from "@/data/chat-data"

export default function MessagesPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<any[]>([])
  const [searchMessage, setSearchMessage] = useState("")

  useEffect(() => {
    // Load conversations from localStorage
    const allConversations = getAllConversations()
    setConversations(allConversations)
  }, [])

  const handleSearchSubmit = () => {
    if (searchMessage.trim()) {
      // For now, redirect to profile page to find new matches
      router.push("/profile")
    }
  }

  return (
    <div className="flex flex-col h-full max-h-[805px] bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header and Content */}
      <div className="flex-1 overflow-y-auto pb-[140px]">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-semibold text-contrast">Messages</h1>
              <p className="text-sm text-muted">{conversations.length} active conversations</p>
            </div>
            <div className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-gray-400" />
              <div className="bg-card border-card rounded-full p-1.5 shadow-md">
                <User className="h-5 w-5 text-blue-500" />
              </div>
            </div>
          </div>

          {/* Recent Matches Section */}
          {conversations.length > 0 && (
            <div className="mb-4">
              <h2 className="text-sm font-medium text-muted mb-2">Recent Matches</h2>
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {conversations.slice(0, 5).map((conversation) => (
                  <div
                    key={conversation.profileId}
                    className="flex-shrink-0 text-center cursor-pointer"
                    onClick={() => router.push(`/messages/${conversation.profileId}`)}
                  >
                    <div className="relative">
                      <img
                        src={conversation.profileImage || "/placeholder.svg?height=64&width=64"}
                        alt={conversation.profileName}
                        className="h-16 w-16 rounded-full border-3 border-blue-300 object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src =
                            "/placeholder.svg?height=64&width=64&text=" +
                            encodeURIComponent(conversation.profileName.charAt(0))
                        }}
                      />
                      <div className="absolute -top-1 -right-1 h-4 w-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">🤝</span>
                      </div>
                    </div>
                    <p className="text-xs mt-1 font-medium truncate w-16 text-contrast">
                      {conversation.profileName.split(" ")[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Message List */}
          <div className="space-y-3">
            {conversations.map((conversation) => (
              <MessagePreview
                key={conversation.profileId}
                name={conversation.profileName}
                avatar={conversation.profileImage}
                message={conversation.lastMessage}
                time={conversation.lastMessageTime}
                isMatch={true}
                onClick={() => router.push(`/messages/${conversation.profileId}`)}
              />
            ))}
          </div>

          {conversations.length === 0 && (
            <div className="text-center py-12 animate-fade-in">
              <div className="h-16 w-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-contrast mb-2">No matches yet</h3>
              <p className="text-muted mb-4">Start swiping to find travelers in your terminal!</p>
              <button
                onClick={() => router.push("/profile")}
                className="bg-gradient-to-r from-blue-400 to-blue-500 text-white px-6 py-2 rounded-full hover:scale-105 transition-transform"
              >
                Start Matching
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fixed Message Input */}
      <div className="absolute bottom-[80px] left-0 right-0 p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-gray-600 shadow-lg">
          <div className="flex items-center p-2">
            <input
              type="text"
              placeholder="Search or start a new chat..."
              value={searchMessage}
              onChange={(e) => setSearchMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit()}
              className="flex-1 px-4 py-2 bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <button
              onClick={handleSearchSubmit}
              className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-300"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0">
        <BottomNav activeTab="messages" />
      </div>
    </div>
  )
}

"use client"

import { MessageCircle, Users } from "lucide-react"

interface MatchModalProps {
  profile: any
  onClose: () => void
  onMessage: () => void
}

export default function MatchModal({ profile, onClose, onMessage }: MatchModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full animate-slide-up">
        <div className="text-center">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
            <img
              src={profile.image || "/placeholder.svg"}
              alt={profile.name}
              className="h-24 w-24 rounded-full mx-auto relative z-10 border-4 border-white shadow-lg"
            />
            <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-2">
              <Users className="h-4 w-4 text-white" />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-1 bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
            Connection Made!
          </h2>
          <p className="text-lg font-semibold mb-1">{profile.name}</p>
          <p className="text-sm text-gray-600 mb-6">{profile.terminal}</p>

          <div className="space-y-3">
            <button
              onClick={onMessage}
              className="w-full bg-gradient-to-r from-blue-500 to-green-600 text-white py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Start Conversation</span>
            </button>

            <button
              onClick={onClose}
              className="w-full bg-gray-100 text-gray-600 py-3 rounded-full font-medium transition-all duration-300 hover:bg-gray-200"
            >
              Keep Swiping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

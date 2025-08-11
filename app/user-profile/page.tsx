"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Edit3, Settings, Heart, MessageCircle, Camera, MapPin, Plane, Home, Puzzle } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import ThemeToggle from "@/components/theme-toggle"

interface UserProfile {
  name: string
  firstName: string
  lastName: string
  email: string
  age: number
  homeLocation: string
  occupation: string
  bio: string
  interests: string[]
  image: string
  terminal: string
  flight: string
  layoverTime: string
}

export default function UserProfilePage() {
  const router = useRouter()
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "You",
    firstName: "",
    lastName: "",
    email: "",
    age: 28,
    homeLocation: "Unknown",
    occupation: "Product Manager",
    bio: "Love connecting with fellow travelers and exploring new places. Always up for a good conversation over coffee!",
    interests: ["Travel", "Coffee", "Technology", "Photography", "Food"],
    image: "/user-avatar.png",
    terminal: "Terminal 2",
    flight: "AC 1234",
    layoverTime: "3hrs 20min",
  })
  const [matches, setMatches] = useState<any[]>([])
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    // Load matches from localStorage
    const savedMatches = localStorage.getItem("layovr_matches")
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches))
    }

    // Load user profile from localStorage - prioritize sign-up data, then saved profile
    const signUpData = localStorage.getItem("layovr_user_data")
    const savedProfile = localStorage.getItem("layovr_user_profile")

    if (signUpData) {
      try {
        // Parse the user data from sign-up
        const userData = JSON.parse(signUpData)
        console.log("Loaded user data:", userData) // Debug log

        // Create initial profile from sign-up data
        const initialProfile = {
          name: userData.name || "You",
          firstName: userData.firstName || "",
          lastName: userData.lastName || "",
          email: userData.email || "",
          age: userData.age || 28,
          homeLocation: userData.homeLocation || "Unknown",
          occupation: userData.occupation || "Traveler",
          bio: userData.bio || "Love connecting with fellow travelers and exploring new places!",
          interests: Array.isArray(userData.interests) ? userData.interests : ["Travel", "Networking", "Coffee"],
          image: userData.image || "/user-avatar.png",
          terminal: "Terminal 2",
          flight: "AC 1234",
          layoverTime: "3hrs 20min",
        }

        // If there's a saved profile, use that instead
        if (savedProfile) {
          setUserProfile({ ...initialProfile, ...JSON.parse(savedProfile) })
        } else {
          setUserProfile(initialProfile)
        }
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }

    // Load flight info if available
    const flightInfo = localStorage.getItem("layovr_flight_info")
    if (flightInfo) {
      try {
        const parsed = JSON.parse(flightInfo)
        setUserProfile((prev) => ({
          ...prev,
          terminal: parsed.terminal || prev.terminal,
          flight: parsed.flightNumber || prev.flight,
          layoverTime: parsed.layoverDuration || prev.layoverTime,
        }))
      } catch (error) {
        console.error("Error parsing flight info:", error)
      }
    }
  }, [])

  const saveProfile = () => {
    localStorage.setItem("layovr_user_profile", JSON.stringify(userProfile))
    setIsEditing(false)
  }

  const stats = {
    totalMatches: matches.length,
    activeChats: matches.filter((m) => m.unread).length,
    profileViews: Math.floor(Math.random() * 50) + 20,
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => router.push("/integrations")}
              className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-2 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors"
            >
              <Puzzle className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-blue-500 dark:bg-blue-600 text-white p-2 rounded-full hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
            >
              {isEditing ? <Settings className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-[120px] space-y-6">
          {/* Profile Card */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
            {/* Profile Image */}
            <div className="relative mb-4">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-blue-200 dark:border-blue-600">
                <img
                  src={userProfile.image || "/placeholder.svg"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-1/2 transform translate-x-16 bg-blue-500 dark:bg-blue-600 text-white p-2 rounded-full hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Profile Info */}
            <div className="text-center mb-4">
              {isEditing ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={userProfile.firstName}
                      onChange={(e) =>
                        setUserProfile({
                          ...userProfile,
                          firstName: e.target.value,
                          name: `${e.target.value} ${userProfile.lastName}`,
                        })
                      }
                      placeholder="First Name"
                      className="text-lg font-bold text-center w-full border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
                    />
                    <input
                      type="text"
                      value={userProfile.lastName}
                      onChange={(e) =>
                        setUserProfile({
                          ...userProfile,
                          lastName: e.target.value,
                          name: `${userProfile.firstName} ${e.target.value}`,
                        })
                      }
                      placeholder="Last Name"
                      className="text-lg font-bold text-center w-full border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
                    />
                  </div>
                  <input
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                    placeholder="Email"
                    className="text-sm text-center w-full border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent text-gray-600 dark:text-gray-300"
                  />
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      value={userProfile.age}
                      onChange={(e) => setUserProfile({ ...userProfile, age: Number.parseInt(e.target.value) })}
                      className="text-gray-600 dark:text-gray-300 text-center w-16 border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent"
                    />
                    <span className="text-gray-600 dark:text-gray-300">•</span>
                    <input
                      type="text"
                      value={userProfile.occupation}
                      onChange={(e) => setUserProfile({ ...userProfile, occupation: e.target.value })}
                      className="text-gray-600 dark:text-gray-300 text-center flex-1 border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent"
                    />
                  </div>
                  <input
                    type="text"
                    value={userProfile.homeLocation}
                    onChange={(e) => setUserProfile({ ...userProfile, homeLocation: e.target.value })}
                    placeholder="Home Location"
                    className="text-sm text-center w-full border-b border-gray-300 dark:border-gray-600 focus:border-blue-500 outline-none bg-transparent text-gray-600 dark:text-gray-300"
                  />
                  <textarea
                    value={userProfile.bio}
                    onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                    className="text-sm text-gray-600 dark:text-gray-300 text-center w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:border-blue-500 outline-none bg-white dark:bg-gray-700"
                    rows={3}
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">{userProfile.name}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-1 text-sm">{userProfile.email}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    {userProfile.age} • {userProfile.occupation}
                  </p>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <Home className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">{userProfile.homeLocation}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{userProfile.bio}</p>
                </>
              )}
            </div>

            {/* Flight Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Plane className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Flight {userProfile.flight}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{userProfile.terminal}</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Layover: {userProfile.layoverTime}</p>
            </div>

            {/* Interests */}
            <div className="mb-4">
              <h3 className="font-medium mb-2 text-gray-900 dark:text-white">Interests</h3>
              {isEditing ? (
                <input
                  type="text"
                  value={userProfile.interests.join(", ")}
                  onChange={(e) =>
                    setUserProfile({
                      ...userProfile,
                      interests: e.target.value.split(", ").filter((i) => i.trim()),
                    })
                  }
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:border-blue-500 outline-none text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Separate interests with commas"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {userProfile.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Save Button */}
            {isEditing && (
              <button
                onClick={saveProfile}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white py-3 rounded-full font-medium hover:scale-105 transition-transform"
              >
                Save Changes
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center mb-2">
                <Heart className="h-5 w-5 text-red-500" />
              </div>
              <p className="text-2xl font-bold text-red-500">{stats.totalMatches}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Total Matches</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center mb-2">
                <MessageCircle className="h-5 w-5 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-blue-500">{stats.activeChats}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Active Chats</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center mb-2">
                <User className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-2xl font-bold text-green-500">{stats.profileViews}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Profile Views</p>
            </div>
          </div>

          {/* Recent Matches */}
          {matches.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="font-medium mb-3 text-gray-900 dark:text-white">Recent Matches</h3>
              <div className="space-y-3">
                {matches.slice(0, 3).map((match) => (
                  <div key={match.id} className="flex items-center space-x-3">
                    <img
                      src={match.image || "/placeholder.svg"}
                      alt={match.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900 dark:text-white">{match.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{match.terminal}</p>
                    </div>
                    <button
                      onClick={() => router.push(`/messages/${match.id}`)}
                      className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      Message
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="user" />
      </div>
    </div>
  )
}

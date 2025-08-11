"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plane, MapPin, Calendar, User } from "lucide-react"

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    homeLocation: "",
    occupation: "",
    bio: "",
    interests: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Save user data to localStorage for profile continuity
    const userData = {
      name: `${formData.firstName} ${formData.lastName}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      age: Number.parseInt(formData.age) || 28,
      homeLocation: formData.homeLocation || "Unknown",
      occupation: formData.occupation || "Traveler",
      bio: formData.bio || "Love connecting with fellow travelers and exploring new places!",
      interests: formData.interests
        ? formData.interests
            .split(",")
            .map((i) => i.trim())
            .filter((i) => i)
        : ["Travel", "Networking", "Coffee"],
      image: "/user-avatar.png",
    }

    localStorage.setItem("layovr_user_data", JSON.stringify(userData))

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4 h-full min-h-[600px] flex flex-col">
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 animate-fade-in">Sign-Up Form</div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 flex-1 flex flex-col animate-slide-up border border-gray-200 dark:border-gray-700">
        {/* Airplane Icon with rotation animation */}
        <div className="mt-2 mb-4 animate-float text-center">
          <Plane className="h-12 w-12 text-blue-500 dark:text-blue-400 transform transition-transform duration-300 hover:rotate-12 hover:scale-110 mx-auto" />
        </div>

        {/* Heading with stagger animation */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold mb-1 animate-fade-in-delay-1 text-gray-900 dark:text-white">
            Connect. Explore.
          </h1>
          <h1 className="text-2xl font-semibold mb-3 animate-fade-in-delay-2 text-gray-900 dark:text-white">Layovr.</h1>
          <p className="text-lg font-light animate-fade-in-delay-3 text-gray-600 dark:text-gray-300">Sign Up Below</p>
        </div>

        {/* Form with enhanced animations */}
        <form onSubmit={handleSubmit} className="w-full space-y-3 flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div className="animate-fade-in-delay-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
            </div>
            <div className="animate-fade-in-delay-4">
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="w-full p-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                required
              />
            </div>
          </div>

          <div className="animate-fade-in-delay-5">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="w-full p-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="animate-fade-in-delay-6">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="Age"
                  min="18"
                  max="99"
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
            </div>
            <div className="animate-fade-in-delay-6">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Home City"
                  value={formData.homeLocation}
                  onChange={(e) => handleInputChange("homeLocation", e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>
            </div>
          </div>

          <div className="animate-fade-in-delay-7">
            <input
              type="text"
              placeholder="Occupation"
              value={formData.occupation}
              onChange={(e) => handleInputChange("occupation", e.target.value)}
              className="w-full p-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              required
            />
          </div>

          <div className="animate-fade-in-delay-7">
            <textarea
              placeholder="Tell us about yourself..."
              value={formData.bio}
              onChange={(e) => handleInputChange("bio", e.target.value)}
              rows={2}
              className="w-full p-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none resize-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          <div className="animate-fade-in-delay-7">
            <input
              type="text"
              placeholder="Interests (comma separated)"
              value={formData.interests}
              onChange={(e) => handleInputChange("interests", e.target.value)}
              className="w-full p-3 bg-green-50 dark:bg-gray-700 rounded-xl border-2 border-transparent transition-all duration-300 focus:border-blue-300 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:shadow-md focus:scale-[1.02] outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          <div className="pt-4 animate-fade-in-delay-7">
            <button
              type="button"
              disabled={isLoading}
              onClick={async (e) => {
                e.preventDefault()
                setIsLoading(true)

                // Save user data to localStorage for profile continuity
                const userData = {
                  name: `${formData.firstName} ${formData.lastName}`,
                  firstName: formData.firstName,
                  lastName: formData.lastName,
                  email: formData.email,
                  age: Number.parseInt(formData.age) || 28,
                  homeLocation: formData.homeLocation || "Unknown",
                  occupation: formData.occupation || "Traveler",
                  bio: formData.bio || "Love connecting with fellow travelers and exploring new places!",
                  interests: formData.interests
                    ? formData.interests
                        .split(",")
                        .map((i) => i.trim())
                        .filter((i) => i)
                    : ["Travel", "Networking", "Coffee"],
                  image: "/user-avatar.png",
                }

                localStorage.setItem("layovr_user_data", JSON.stringify(userData))

                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1000))
                setIsLoading(false)

                // Navigate programmatically after data is saved
                router.push("/profile")
              }}
              className="w-full bg-gradient-to-r from-blue-400 to-blue-500 dark:from-blue-500 dark:to-blue-600 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 hover:from-blue-500 hover:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  Loading...
                </div>
              ) : (
                "Let's Go"
              )}
              <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-300"></div>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

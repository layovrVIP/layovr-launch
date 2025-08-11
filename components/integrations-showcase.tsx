"use client"

import type React from "react"

import { useState } from "react"
import { Globe, Calendar, CloudRain, Languages, DollarSign, Bell, Map, Award, Car, Utensils } from "lucide-react"

interface IntegrationCardProps {
  icon: React.ReactNode
  title: string
  description: string
  status: "available" | "coming-soon" | "beta"
  onClick: () => void
}

function IntegrationCard({ icon, title, description, status, onClick }: IntegrationCardProps) {
  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start space-x-3">
        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-900 dark:text-white">{title}</h3>
            {status === "available" ? (
              <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2 py-0.5 rounded-full">
                Available
              </span>
            ) : status === "beta" ? (
              <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs px-2 py-0.5 rounded-full">
                Beta
              </span>
            ) : (
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            )}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{description}</p>
        </div>
      </div>
    </div>
  )
}

export default function IntegrationsShowcase() {
  const [showModal, setShowModal] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null)

  const handleIntegrationClick = (title: string) => {
    setSelectedIntegration(title)
    setShowModal(true)
  }

  const integrations = [
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Social Media Sharing",
      description: "Share your connections and experiences on social media",
      status: "available" as const,
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "Flight Calendar",
      description: "Sync your flights with your calendar app",
      status: "available" as const,
    },
    {
      icon: <CloudRain className="h-5 w-5" />,
      title: "Weather Forecast",
      description: "Get real-time weather updates for your destination",
      status: "beta" as const,
    },
    {
      icon: <Languages className="h-5 w-5" />,
      title: "Translation",
      description: "Translate conversations with international travelers",
      status: "coming-soon" as const,
    },
    {
      icon: <DollarSign className="h-5 w-5" />,
      title: "Currency Converter",
      description: "Convert between currencies for your travel needs",
      status: "beta" as const,
    },
    {
      icon: <Bell className="h-5 w-5" />,
      title: "Push Notifications",
      description: "Get alerts for flight updates and new matches",
      status: "available" as const,
    },
    {
      icon: <Map className="h-5 w-5" />,
      title: "Airport Navigation",
      description: "Interactive maps to navigate through airports",
      status: "beta" as const,
    },
    {
      icon: <Award className="h-5 w-5" />,
      title: "Loyalty Programs",
      description: "Connect your airline and hotel loyalty accounts",
      status: "coming-soon" as const,
    },
    {
      icon: <Car className="h-5 w-5" />,
      title: "Ride Sharing",
      description: "Book rides to and from the airport",
      status: "coming-soon" as const,
    },
    {
      icon: <Utensils className="h-5 w-5" />,
      title: "Restaurant Reservations",
      description: "Make reservations at airport restaurants",
      status: "coming-soon" as const,
    },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Available Integrations</h2>
      <div className="grid grid-cols-1 gap-3">
        {integrations.map((integration) => (
          <IntegrationCard
            key={integration.title}
            icon={integration.icon}
            title={integration.title}
            description={integration.description}
            status={integration.status}
            onClick={() => handleIntegrationClick(integration.title)}
          />
        ))}
      </div>

      {/* Integration Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full animate-slide-up">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{selectedIntegration}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This integration will enhance your travel experience by connecting with your favorite services.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Integration logic would go here
                  setShowModal(false)
                }}
                className="flex-1 py-2 px-4 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

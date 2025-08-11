"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Settings } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import IntegrationsShowcase from "@/components/integrations-showcase"
import ThemeToggle from "@/components/theme-toggle"

export default function IntegrationsPage() {
  const router = useRouter()

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button
              onClick={() => router.back()}
              className="mr-3 bg-white dark:bg-gray-800 rounded-full p-2 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Integrations</h1>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => router.push("/settings")}
              className="bg-white dark:bg-gray-800 rounded-full p-2 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Enhance Your Experience</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Connect Layovr with your favorite services to make your travel experience even better. Sync your calendar,
            share on social media, get weather updates, and more.
          </p>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-[120px]">
          <IntegrationsShowcase />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="user" />
      </div>
    </div>
  )
}

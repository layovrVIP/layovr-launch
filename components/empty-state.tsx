import { PlaneTakeoff, Search } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function EmptyState() {
  return (
    <div className="flex flex-col h-full min-h-[600px] bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-xs mx-auto">
          <div className="relative mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <PlaneTakeoff className="h-12 w-12 text-gray-400 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">You've Been Grounded!</h2>
            <p className="text-gray-500 dark:text-gray-400">No more matches in your airport. Fly safe!</p>
          </div>

          <button className="bg-gradient-to-r from-blue-400 to-blue-500 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 hover:from-blue-500 hover:to-blue-600 hover:scale-105 hover:shadow-lg active:scale-95 flex items-center justify-center space-x-2 mx-auto">
            <Search className="h-4 w-4" />
            <span>Search Other Terminals</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

import { Plane } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function LoadingState() {
  return (
    <div className="flex flex-col h-full min-h-[600px] bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-xs mx-auto">
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-300 border-t-blue-500"></div>
            <Plane className="h-10 w-10 text-blue-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-blue-700 dark:text-blue-400">Loading New Flyers</h2>
            <p className="text-gray-500 dark:text-gray-400">Finding travelers in your terminal...</p>
          </div>

          {/* Animated dots */}
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

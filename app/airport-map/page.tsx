"use client"

import { useRouter } from "next/navigation"
import { User, ChevronLeft } from "lucide-react"
import BottomNav from "@/components/bottom-nav"

export default function AirportMapPage() {
  const router = useRouter()

  return (
    <div className="flex flex-col h-full min-h-[600px]">
      <div className="p-4 flex-1">
        <div className="text-sm text-gray-500 mb-2">Messaging</div>

        {/* Map Card */}
        <div className="relative bg-white rounded-3xl shadow-lg p-0 mb-4">
          {/* User icon in top right */}
          <div className="absolute top-3 right-3 bg-white rounded-full p-1.5 z-10">
            <User className="h-5 w-5" />
          </div>

          {/* Back button */}
          <div
            className="absolute top-3 left-3 bg-blue-500 rounded-full p-1.5 z-10 cursor-pointer"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </div>

          {/* Airport Info */}
          <div className="pt-12 px-4">
            <div className="bg-white rounded-xl shadow-md p-3 mb-4">
              <p className="text-blue-600 font-medium">Current Airport: YYZ (Toronto, ON)</p>
              <p className="text-sm text-gray-500">Weather: 31° Windy</p>
            </div>

            {/* Terminal Map */}
            <div className="bg-white rounded-xl overflow-hidden mb-4">
              <div className="relative">
                <div className="w-full h-[400px] bg-gray-100 flex flex-col">
                  {/* Terminal Map Image - Using a placeholder with mint green paths */}
                  <div className="flex-1 relative">
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-bold mb-2">TERMINAL 1</p>
                        <div className="w-full h-[150px] bg-white relative">
                          {/* Terminal layout with mint green paths */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 bg-green-100 opacity-70"></div>
                          <div className="absolute bottom-0 left-1/4 w-1/2 h-1/4 bg-green-100 opacity-70"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-8 bg-white flex items-center justify-center">
                    <p className="text-xs text-gray-500">P1 Parking</p>
                  </div>

                  <div className="flex-1 relative">
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-bold mb-2">TERMINAL 2</p>
                        <div className="w-full h-[150px] bg-white relative">
                          {/* Terminal layout with mint green paths */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-3/4 bg-green-100 opacity-70"></div>
                          <div className="absolute top-3/4 left-1/4 w-1/2 h-1/4 bg-green-100 opacity-70"></div>
                          <div className="absolute top-1/2 right-1/4 w-1/4 h-1/2 bg-green-100 opacity-70"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="messages" />
    </div>
  )
}

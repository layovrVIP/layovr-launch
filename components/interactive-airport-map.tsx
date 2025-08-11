"use client"

import type React from "react"

import { useState, useRef } from "react"
import { ZoomIn, ZoomOut, RotateCcw, MapPin, Plane, Coffee, ShoppingBag, Utensils } from "lucide-react"
import { useHaptic } from "@/hooks/use-haptic"

interface MapLocation {
  id: string
  name: string
  type: "gate" | "restaurant" | "shop" | "lounge" | "service" | "you"
  x: number
  y: number
  terminal?: string
  description?: string
}

interface InteractiveAirportMapProps {
  airportCode: string
  currentTerminal?: string
}

export default function InteractiveAirportMap({
  airportCode,
  currentTerminal = "Terminal 1",
}: InteractiveAirportMapProps) {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const { triggerHaptic } = useHaptic()

  // Mock airport data - in real app, this would come from an API
  const getAirportLocations = (code: string): MapLocation[] => {
    const locations: { [key: string]: MapLocation[] } = {
      YYZ: [
        { id: "you", name: "You are here", type: "you", x: 50, y: 60, terminal: "Terminal 1" },
        { id: "gate-b12", name: "Gate B12", type: "gate", x: 30, y: 40, terminal: "Terminal 1" },
        { id: "gate-b15", name: "Gate B15", type: "gate", x: 70, y: 40, terminal: "Terminal 1" },
        { id: "tim-hortons", name: "Tim Hortons", type: "restaurant", x: 45, y: 30, description: "Coffee & Donuts" },
        { id: "duty-free", name: "Duty Free", type: "shop", x: 60, y: 50, description: "Tax-free shopping" },
        { id: "maple-lounge", name: "Maple Leaf Lounge", type: "lounge", x: 25, y: 70, description: "Premium lounge" },
      ],
      ORD: [
        { id: "you", name: "You are here", type: "you", x: 40, y: 50, terminal: "Terminal 1" },
        { id: "gate-b8", name: "Gate B8", type: "gate", x: 20, y: 30, terminal: "Terminal 1" },
        { id: "gate-f12", name: "Gate F12", type: "gate", x: 80, y: 30, terminal: "Terminal 2" },
        {
          id: "garrett",
          name: "Garrett Popcorn",
          type: "restaurant",
          x: 35,
          y: 25,
          description: "Chicago's famous popcorn",
        },
        { id: "pequods", name: "Pequod's Pizza", type: "restaurant", x: 75, y: 60, description: "Deep dish pizza" },
        { id: "united-club", name: "United Club", type: "lounge", x: 15, y: 65, description: "Premium lounge" },
      ],
      LAX: [
        { id: "you", name: "You are here", type: "you", x: 45, y: 55, terminal: "Terminal 3" },
        { id: "gate-35", name: "Gate 35", type: "gate", x: 30, y: 35, terminal: "Terminal 3" },
        { id: "gate-8", name: "Gate 8", type: "gate", x: 70, y: 35, terminal: "Terminal 1" },
        { id: "innout", name: "In-N-Out Express", type: "restaurant", x: 40, y: 40, description: "California burgers" },
        {
          id: "blue-bottle",
          name: "Blue Bottle Coffee",
          type: "restaurant",
          x: 65,
          y: 50,
          description: "Premium coffee",
        },
        { id: "star-lounge", name: "Star Alliance Lounge", type: "lounge", x: 20, y: 70, description: "Luxury lounge" },
      ],
    }
    return locations[code] || locations.YYZ
  }

  const locations = getAirportLocations(airportCode)

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3))
    triggerHaptic("light")
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.5))
    triggerHaptic("light")
  }

  const handleReset = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
    triggerHaptic("medium")
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleLocationClick = (location: MapLocation) => {
    setSelectedLocation(location)
    triggerHaptic("success")
  }

  const getLocationIcon = (type: string) => {
    switch (type) {
      case "gate":
        return <Plane className="h-3 w-3" />
      case "restaurant":
        return <Utensils className="h-3 w-3" />
      case "shop":
        return <ShoppingBag className="h-3 w-3" />
      case "lounge":
        return <Coffee className="h-3 w-3" />
      case "you":
        return <MapPin className="h-4 w-4" />
      default:
        return <MapPin className="h-3 w-3" />
    }
  }

  const getLocationColor = (type: string) => {
    switch (type) {
      case "gate":
        return "bg-blue-500"
      case "restaurant":
        return "bg-orange-500"
      case "shop":
        return "bg-purple-500"
      case "lounge":
        return "bg-green-500"
      case "you":
        return "bg-red-500 animate-pulse"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="relative w-full h-full bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
      {/* Map Container */}
      <div
        ref={mapRef}
        className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Map Background */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-600"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            transformOrigin: "center",
          }}
        >
          {/* Terminal Outlines */}
          <div className="absolute top-[10%] left-[10%] w-[35%] h-[30%] border-2 border-blue-300 dark:border-blue-600 rounded-lg bg-white dark:bg-gray-800 bg-opacity-50">
            <div className="p-2 text-xs font-medium text-blue-700 dark:text-blue-300">Terminal 1</div>
          </div>
          <div className="absolute top-[10%] right-[10%] w-[35%] h-[30%] border-2 border-green-300 dark:border-green-600 rounded-lg bg-white dark:bg-gray-800 bg-opacity-50">
            <div className="p-2 text-xs font-medium text-green-700 dark:text-green-300">Terminal 2</div>
          </div>
          <div className="absolute bottom-[10%] left-[25%] w-[50%] h-[25%] border-2 border-purple-300 dark:border-purple-600 rounded-lg bg-white dark:bg-gray-800 bg-opacity-50">
            <div className="p-2 text-xs font-medium text-purple-700 dark:text-purple-300">Terminal 3</div>
          </div>

          {/* Walkways */}
          <div className="absolute top-[40%] left-[45%] w-[10%] h-[20%] bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="absolute top-[35%] left-[20%] w-[60%] h-[5%] bg-gray-300 dark:bg-gray-600 rounded"></div>

          {/* Location Markers */}
          {locations.map((location) => (
            <div
              key={location.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${getLocationColor(location.type)} text-white rounded-full p-2 cursor-pointer hover:scale-110 transition-transform shadow-lg z-10`}
              style={{
                left: `${location.x}%`,
                top: `${location.y}%`,
              }}
              onClick={() => handleLocationClick(location)}
            >
              {getLocationIcon(location.type)}
            </div>
          ))}
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button
          onClick={handleZoomIn}
          className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-md hover:scale-105 transition-transform"
        >
          <ZoomIn className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </button>
        <button
          onClick={handleZoomOut}
          className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-md hover:scale-105 transition-transform"
        >
          <ZoomOut className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </button>
        <button
          onClick={handleReset}
          className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-md hover:scale-105 transition-transform"
        >
          <RotateCcw className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-md">
        <div className="text-xs font-medium text-gray-900 dark:text-white mb-2">Legend</div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="bg-red-500 rounded-full p-1">
              <MapPin className="h-2 w-2 text-white" />
            </div>
            <span className="text-gray-600 dark:text-gray-400">You</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 rounded-full p-1">
              <Plane className="h-2 w-2 text-white" />
            </div>
            <span className="text-gray-600 dark:text-gray-400">Gates</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-orange-500 rounded-full p-1">
              <Utensils className="h-2 w-2 text-white" />
            </div>
            <span className="text-gray-600 dark:text-gray-400">Food</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-purple-500 rounded-full p-1">
              <ShoppingBag className="h-2 w-2 text-white" />
            </div>
            <span className="text-gray-600 dark:text-gray-400">Shops</span>
          </div>
        </div>
      </div>

      {/* Location Details Modal */}
      {selectedLocation && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 max-w-xs w-full mx-4 animate-slide-up">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{selectedLocation.name}</h3>
            {selectedLocation.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{selectedLocation.description}</p>
            )}
            {selectedLocation.terminal && (
              <p className="text-xs text-blue-600 dark:text-blue-400 mb-3">{selectedLocation.terminal}</p>
            )}
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedLocation(null)}
                className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
              >
                Close
              </button>
              <button
                onClick={() => {
                  // Navigate to location or show directions
                  setSelectedLocation(null)
                  triggerHaptic("success")
                }}
                className="flex-1 py-2 px-3 bg-blue-500 dark:bg-blue-600 text-white rounded-lg text-sm"
              >
                Directions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Level Indicator */}
      <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg px-2 py-1 shadow-md">
        <span className="text-xs text-gray-600 dark:text-gray-400">Zoom: {Math.round(zoom * 100)}%</span>
      </div>
    </div>
  )
}

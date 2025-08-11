"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, MapPin, Percent, Filter, Search, ExternalLink } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import PremiumCard from "@/components/premium-card"
import InteractiveAirportMap from "@/components/interactive-airport-map"
import { getDealsByAirport, getDealsByCategory, searchDeals } from "@/data/deals"
import { getAirportByCode } from "@/data/airports"
import { useHaptic } from "@/hooks/use-haptic"

export default function AirportPage() {
  const router = useRouter()
  const { triggerHaptic } = useHaptic()
  const [activeTab, setActiveTab] = useState<"deals" | "map">("deals")
  const [currentAirport, setCurrentAirport] = useState("YYZ")
  const [deals, setDeals] = useState<any[]>([])
  const [filteredDeals, setFilteredDeals] = useState<any[]>([])
  const [airportData, setAirportData] = useState<any>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"popularity" | "rating" | "discount">("popularity")

  const categories = [
    { id: "all", name: "All", icon: "🏪" },
    { id: "food", name: "Food", icon: "🍽️" },
    { id: "retail", name: "Shopping", icon: "🛍️" },
    { id: "lounge", name: "Lounges", icon: "✈️" },
    { id: "transport", name: "Transport", icon: "🚗" },
    { id: "service", name: "Services", icon: "🔧" },
  ]

  useEffect(() => {
    const flightInfo = localStorage.getItem("layovr_flight_info")
    if (flightInfo) {
      const parsed = JSON.parse(flightInfo)
      const airport = parsed.layoverAirport || "YYZ"
      setCurrentAirport(airport)
      loadAirportData(airport)
    } else {
      loadAirportData("YYZ")
    }

    // Listen for flight info updates
    const handleFlightUpdate = (event: any) => {
      const airport = event.detail.layoverAirport || "YYZ"
      console.log("Airport page received flight update:", airport)
      setCurrentAirport(airport)
      loadAirportData(airport)
    }

    window.addEventListener("flightInfoUpdated", handleFlightUpdate)
    return () => window.removeEventListener("flightInfoUpdated", handleFlightUpdate)
  }, [])

  const loadAirportData = (airportCode: string) => {
    const airport = getAirportByCode(airportCode)
    setAirportData(airport)

    const airportDeals = getDealsByAirport(airportCode)
    setDeals(airportDeals)
    setFilteredDeals(airportDeals)
  }

  useEffect(() => {
    let filtered = deals

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = getDealsByCategory(currentAirport, selectedCategory as any)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = searchDeals(currentAirport, searchQuery)
    }

    // Sort deals
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "popularity":
          return b.popularity - a.popularity
        case "rating":
          return b.rating - a.rating
        case "discount":
          const aDiscount = Number.parseInt(a.discount.replace(/[^\d]/g, ""))
          const bDiscount = Number.parseInt(b.discount.replace(/[^\d]/g, ""))
          return bDiscount - aDiscount
        default:
          return 0
      }
    })

    setFilteredDeals(filtered)
  }, [deals, selectedCategory, searchQuery, sortBy, currentAirport])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    triggerHaptic("selection")
  }

  const handleDealClick = (dealId: string) => {
    triggerHaptic("light")
    router.push(`/deals/${dealId}`)
  }

  const getWeatherInfo = () => {
    const weatherData = {
      YYZ: { temp: "31°", condition: "Windy", icon: "🌬️" },
      ORD: { temp: "28°", condition: "Cloudy", icon: "☁️" },
      LAX: { temp: "75°", condition: "Sunny", icon: "☀️" },
      JFK: { temp: "45°", condition: "Rainy", icon: "🌧️" },
    }
    return weatherData[currentAirport as keyof typeof weatherData] || weatherData.YYZ
  }

  const getAirportWebsite = (code: string) => {
    const websites = {
      YYZ: "https://www.torontopearson.com",
      ORD: "https://www.flychicago.com/ohare",
      LAX: "https://www.flylax.com",
      JFK: "https://www.jfkairport.com",
    }
    return websites[code as keyof typeof websites]
  }

  const weather = getWeatherInfo()

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-semibold text-contrast">{currentAirport} Airport</h1>
              <button
                onClick={() => window.open(getAirportWebsite(currentAirport), "_blank")}
                className="text-blue-500 hover:text-blue-600 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <p className="text-sm text-muted">
                {airportData?.city}, {airportData?.country}
              </p>
              <span className="text-lg">{weather.icon}</span>
              <p className="text-sm text-muted">
                {weather.temp} {weather.condition}
              </p>
            </div>
          </div>
          <div className="bg-card border-card rounded-full p-1.5 shadow-md">
            <User className="h-5 w-5 text-blue-500" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-4">
          <button
            onClick={() => {
              setActiveTab("deals")
              triggerHaptic("selection")
            }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === "deals"
                ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            <Percent className="h-4 w-4 inline mr-1" />
            Deals ({filteredDeals.length})
          </button>
          <button
            onClick={() => {
              setActiveTab("map")
              triggerHaptic("selection")
            }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === "map"
                ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            <MapPin className="h-4 w-4 inline mr-1" />
            Map
          </button>
        </div>

        {/* Search and Filter - Only show for deals tab */}
        {activeTab === "deals" && (
          <div className="space-y-3">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search deals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === category.id
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-muted">Sort by:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-sm rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="popularity">Popularity</option>
                <option value="rating">Rating</option>
                <option value="discount">Discount</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-[120px]">
          {activeTab === "deals" ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredDeals.length > 0 ? (
                filteredDeals.map((deal) => (
                  <PremiumCard key={deal.id} deal={deal} onClick={() => handleDealClick(deal.id)} />
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Percent className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-contrast mb-2">No deals found</h3>
                  <p className="text-muted">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive Map */}
              <div className="h-[400px] rounded-xl overflow-hidden">
                <InteractiveAirportMap airportCode={currentAirport} />
              </div>

              {/* Terminal Information */}
              {airportData?.terminals && (
                <div className="bg-card border-card rounded-xl shadow-sm p-4">
                  <h4 className="font-medium text-contrast mb-3">Terminal Information</h4>
                  <div className="space-y-3">
                    {airportData.terminals.map((terminal: any, index: number) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-contrast">{terminal.name}</span>
                          <span className="text-xs text-muted">{terminal.gates.join(", ")}</span>
                        </div>
                        <div className="text-xs text-muted">
                          <p>
                            <strong>Restaurants:</strong> {terminal.restaurants.slice(0, 3).join(", ")}
                          </p>
                          <p>
                            <strong>Shops:</strong> {terminal.shops.slice(0, 3).join(", ")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Airport Amenities */}
              {airportData?.amenities && (
                <div className="bg-card border-card rounded-xl shadow-sm p-4">
                  <h4 className="font-medium text-contrast mb-3">Airport Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {airportData.amenities.map((amenity: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-xs"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="airport" />
      </div>
    </div>
  )
}

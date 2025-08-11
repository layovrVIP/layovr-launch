"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plane, CreditCard, Save, Search, MapPin, Clock, Wifi } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import { getAirportByCode, searchAirports } from "@/data/airports"
import { useHaptic } from "@/hooks/use-haptic"
import { useLocation } from "@/hooks/use-location"

interface FlightInfo {
  flightNumber: string
  airline: string
  departureAirport: string
  arrivalAirport: string
  layoverAirport: string
  departureTime: string
  arrivalTime: string
  layoverDuration: string
  terminal: string
  gate: string
  rewardsPrograms: string[]
}

export default function FlightInfoPage() {
  const router = useRouter()
  const { triggerHaptic } = useHaptic()
  const { location, getCurrentLocation } = useLocation()
  const [flightInfo, setFlightInfo] = useState<FlightInfo>({
    flightNumber: "",
    airline: "",
    departureAirport: "",
    arrivalAirport: "",
    layoverAirport: "",
    departureTime: "",
    arrivalTime: "",
    layoverDuration: "",
    terminal: "",
    gate: "",
    rewardsPrograms: [],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<any>(null)
  const [successMessage, setSuccessMessage] = useState("")
  const [airportSuggestions, setAirportSuggestions] = useState<any[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [currentAirportData, setCurrentAirportData] = useState<any>(null)

  useEffect(() => {
    // Load saved flight info
    const saved = localStorage.getItem("layovr_flight_info")
    if (saved) {
      const parsedInfo = JSON.parse(saved)
      setFlightInfo(parsedInfo)

      // Load airport data
      if (parsedInfo.layoverAirport) {
        const airportData = getAirportByCode(parsedInfo.layoverAirport)
        setCurrentAirportData(airportData)
      }
    }
  }, [])

  // Auto-detect location
  useEffect(() => {
    if (location?.airport && location.airport !== flightInfo.layoverAirport) {
      setFlightInfo((prev) => ({
        ...prev,
        layoverAirport: location.airport!,
      }))

      const airportData = getAirportByCode(location.airport)
      setCurrentAirportData(airportData)
    }
  }, [location, flightInfo.layoverAirport])

  const lookupFlight = async () => {
    if (!flightInfo.flightNumber) return

    setIsLoading(true)
    triggerHaptic("light")

    try {
      // Simulate API call - in real app, use FlightAware or similar
      const mockFlightData = await simulateFlightLookup(flightInfo.flightNumber)
      if (mockFlightData) {
        const updatedFlightInfo = {
          ...flightInfo,
          ...mockFlightData,
        }
        setFlightInfo(updatedFlightInfo)
        setSearchResults(mockFlightData)

        // Load airport data
        const airportData = getAirportByCode(mockFlightData.layoverAirport)
        setCurrentAirportData(airportData)

        // Immediately save to localStorage so other components can access it
        localStorage.setItem("layovr_flight_info", JSON.stringify(updatedFlightInfo))

        // Immediately dispatch the event to update other components
        console.log("Dispatching flight update event with airport:", mockFlightData.layoverAirport)
        window.dispatchEvent(
          new CustomEvent("flightInfoUpdated", {
            detail: updatedFlightInfo,
          }),
        )

        triggerHaptic("success")
      }
    } catch (error) {
      console.error("Flight lookup failed:", error)
      triggerHaptic("error")
    } finally {
      setIsLoading(false)
    }
  }

  const simulateFlightLookup = async (flightNumber: string): Promise<any> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock flight data based on common routes
    const mockData: { [key: string]: any } = {
      UA1234: {
        airline: "United Airlines",
        departureAirport: "LAX",
        arrivalAirport: "JFK",
        layoverAirport: "ORD",
        departureTime: "08:30",
        arrivalTime: "18:45",
        layoverDuration: "2hrs 30min",
        terminal: "Terminal 1",
        gate: "B12",
      },
      AC123: {
        airline: "Air Canada",
        departureAirport: "YVR",
        arrivalAirport: "LHR",
        layoverAirport: "YYZ",
        departureTime: "14:20",
        arrivalTime: "09:15+1",
        layoverDuration: "3hrs 45min",
        terminal: "Terminal 1",
        gate: "C24",
      },
      AA456: {
        airline: "American Airlines",
        departureAirport: "MIA",
        arrivalAirport: "LAX",
        layoverAirport: "ORD",
        departureTime: "11:15",
        arrivalTime: "16:30",
        layoverDuration: "1hr 55min",
        terminal: "Terminal 3",
        gate: "K8",
      },
    }

    return mockData[flightNumber.toUpperCase()] || null
  }

  const handleAirportSearch = (value: string, field: string) => {
    setFlightInfo((prev) => ({ ...prev, [field]: value }))

    if (value.length >= 2) {
      const suggestions = searchAirports(value)
      setAirportSuggestions(suggestions)
      setShowSuggestions(true)
    } else {
      setShowSuggestions(false)
    }
  }

  const selectAirport = (airport: any, field: string) => {
    setFlightInfo((prev) => ({ ...prev, [field]: airport.code }))
    setShowSuggestions(false)

    if (field === "layoverAirport") {
      setCurrentAirportData(airport)
    }

    triggerHaptic("selection")
  }

  const saveFlightInfo = () => {
    localStorage.setItem("layovr_flight_info", JSON.stringify(flightInfo))

    // Trigger app-wide update with the new airport
    console.log("Saving and dispatching flight update event with airport:", flightInfo.layoverAirport)
    window.dispatchEvent(
      new CustomEvent("flightInfoUpdated", {
        detail: flightInfo,
      }),
    )

    // Show success message
    setSuccessMessage("Flight information saved! Airport and profiles updated.")
    setTimeout(() => setSuccessMessage(""), 3000)

    triggerHaptic("success")

    // Navigate after a short delay to show the success message
    setTimeout(() => router.push("/profile"), 1500)
  }

  const addRewardsProgram = (program: string) => {
    if (program && !flightInfo.rewardsPrograms.includes(program)) {
      setFlightInfo((prev) => ({
        ...prev,
        rewardsPrograms: [...prev.rewardsPrograms, program],
      }))
      triggerHaptic("light")
    }
  }

  const removeRewardsProgram = (program: string) => {
    setFlightInfo((prev) => ({
      ...prev,
      rewardsPrograms: prev.rewardsPrograms.filter((p) => p !== program),
    }))
    triggerHaptic("light")
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Fixed Header */}
      <div className="flex-shrink-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-contrast">Flight Information</h1>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-100 dark:bg-green-900/20 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-400 px-4 py-3 rounded mt-4 animate-fade-in">
            <p>{successMessage}</p>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-[120px] space-y-6">
          {/* Location Detection */}
          <div className="bg-card border-card rounded-3xl shadow-xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-contrast">
              <MapPin className="h-5 w-5 mr-2 text-blue-500" />
              Location Detection
            </h2>

            <button
              onClick={getCurrentLocation}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl hover:scale-105 transition-transform flex items-center justify-center space-x-2"
            >
              <MapPin className="h-4 w-4" />
              <span>Auto-Detect Current Airport</span>
            </button>

            {location && (
              <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-green-800 dark:text-green-400 font-medium">✓ Detected: {location.airport}</p>
              </div>
            )}
          </div>

          {/* Flight Lookup */}
          <div className="bg-card border-card rounded-3xl shadow-xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-contrast">
              <Search className="h-5 w-5 mr-2 text-blue-500" />
              Flight Lookup
            </h2>

            <div className="flex space-x-2 mb-4">
              <input
                type="text"
                placeholder="Flight Number (e.g., UA1234)"
                value={flightInfo.flightNumber}
                onChange={(e) => setFlightInfo((prev) => ({ ...prev, flightNumber: e.target.value }))}
                className="flex-1 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              <button
                onClick={lookupFlight}
                disabled={isLoading || !flightInfo.flightNumber}
                className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 disabled:opacity-50 flex items-center transition-all"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </button>
            </div>

            {searchResults && (
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 mb-4">
                <p className="text-green-800 dark:text-green-400 font-medium">
                  ✓ Flight found! Information updated below.
                </p>
                <p className="text-sm text-green-700 dark:text-green-500 mt-1">
                  Layover Airport: {searchResults.layoverAirport}
                </p>
              </div>
            )}
          </div>

          {/* Current Airport Info */}
          {currentAirportData && (
            <div className="bg-card border-card rounded-3xl shadow-xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center text-contrast">
                <Plane className="h-5 w-5 mr-2 text-blue-500" />
                {currentAirportData.name}
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted">Location</p>
                  <p className="font-medium text-contrast">
                    {currentAirportData.city}, {currentAirportData.country}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted">Terminals</p>
                  <p className="font-medium text-contrast">{currentAirportData.terminals.length} terminals</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Wifi className="h-4 w-4 text-green-500" />
                  <span className="text-muted">Free WiFi</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-muted">{currentAirportData.timezone}</span>
                </div>
              </div>
            </div>
          )}

          {/* Flight Details */}
          <div className="bg-card border-card rounded-3xl shadow-xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-contrast">
              <Plane className="h-5 w-5 mr-2 text-blue-500" />
              Flight Details
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Airline</label>
                <input
                  type="text"
                  value={flightInfo.airline}
                  onChange={(e) => setFlightInfo((prev) => ({ ...prev, airline: e.target.value }))}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="United Airlines"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Flight Number</label>
                <input
                  type="text"
                  value={flightInfo.flightNumber}
                  onChange={(e) => setFlightInfo((prev) => ({ ...prev, flightNumber: e.target.value }))}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="UA1234"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 relative">
              <div>
                <label className="block text-sm font-medium text-muted mb-1">From</label>
                <input
                  type="text"
                  value={flightInfo.departureAirport}
                  onChange={(e) => handleAirportSearch(e.target.value, "departureAirport")}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="LAX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Layover</label>
                <input
                  type="text"
                  value={flightInfo.layoverAirport}
                  onChange={(e) => handleAirportSearch(e.target.value, "layoverAirport")}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="ORD"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">To</label>
                <input
                  type="text"
                  value={flightInfo.arrivalAirport}
                  onChange={(e) => handleAirportSearch(e.target.value, "arrivalAirport")}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="JFK"
                />
              </div>

              {/* Airport Suggestions */}
              {showSuggestions && airportSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-card border-card rounded-xl shadow-xl max-h-48 overflow-y-auto">
                  {airportSuggestions.map((airport) => (
                    <div
                      key={airport.code}
                      className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      onClick={() => selectAirport(airport, "layoverAirport")}
                    >
                      <div className="font-medium text-contrast">
                        {airport.code} - {airport.name}
                      </div>
                      <div className="text-sm text-muted">
                        {airport.city}, {airport.country}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Terminal</label>
                <input
                  type="text"
                  value={flightInfo.terminal}
                  onChange={(e) => setFlightInfo((prev) => ({ ...prev, terminal: e.target.value }))}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Terminal 1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Gate</label>
                <input
                  type="text"
                  value={flightInfo.gate}
                  onChange={(e) => setFlightInfo((prev) => ({ ...prev, gate: e.target.value }))}
                  className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="B12"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-1">Layover Duration</label>
              <input
                type="text"
                value={flightInfo.layoverDuration}
                onChange={(e) => setFlightInfo((prev) => ({ ...prev, layoverDuration: e.target.value }))}
                className="w-full p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="2hrs 30min"
              />
            </div>
          </div>

          {/* Rewards Programs */}
          <div className="bg-card border-card rounded-3xl shadow-xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-contrast">
              <CreditCard className="h-5 w-5 mr-2 text-blue-500" />
              Rewards Programs
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
              {flightInfo.rewardsPrograms.map((program, index) => (
                <span
                  key={index}
                  className="bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {program}
                  <button
                    onClick={() => removeRewardsProgram(program)}
                    className="ml-2 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                "United MileagePlus",
                "Delta SkyMiles",
                "American AAdvantage",
                "Air Canada Aeroplan",
                "British Airways Executive Club",
                "Emirates Skywards",
              ].map((program) => (
                <button
                  key={program}
                  onClick={() => addRewardsProgram(program)}
                  className="p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-colors disabled:opacity-50"
                  disabled={flightInfo.rewardsPrograms.includes(program)}
                >
                  {program}
                </button>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={saveFlightInfo}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-full font-medium hover:scale-105 transition-transform flex items-center justify-center space-x-2"
          >
            <Save className="h-5 w-5" />
            <span>Save Flight Information</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="user" />
      </div>
    </div>
  )
}

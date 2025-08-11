"use client"

import { useRouter } from "next/navigation"
import { User } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import DealCard from "@/components/deal-card"
import { useEffect, useState } from "react"

export default function DealsPage() {
  const router = useRouter()
  const [currentAirport, setCurrentAirport] = useState("YYZ")
  const [deals, setDeals] = useState<any[]>([])

  const loadDealsForAirport = (airportCode: string) => {
    const airportDeals = {
      YYZ: [
        {
          id: "1",
          name: "Frontera Grill - 25% Discount",
          description: "Enjoy 25% off your first order at Frontera Grill, located in Terminal 2",
          image: "/frontera-grill.jpg",
        },
        {
          id: "2",
          name: "Sweetgreen - $5 Off",
          description: "Get $5 off your first order at Sweetgreen, near gate L11",
          image: "/sweetgreen.jpg",
        },
        {
          id: "3",
          name: "Sixt Car Rental - $30 Off",
          description: "Receive $30 off your next Sixt vehicle rental, over 800 locations available",
          image: "/sixt-car.jpg",
        },
      ],
      ORD: [
        {
          id: "4",
          name: "Garrett Popcorn - 20% Off",
          description: "Chicago's famous popcorn with 20% off your order at Terminal 1",
          image: "/garrett-popcorn.jpg",
        },
        {
          id: "5",
          name: "Pequod's Pizza - $10 Off",
          description: "Authentic Chicago deep dish pizza, $10 off orders over $30",
          image: "/pequods-pizza.jpg",
        },
        {
          id: "6",
          name: "Avis Car Rental - $25 Off",
          description: "Rent a car in Chicago with $25 off weekend rentals",
          image: "/avis-rental.jpg",
        },
      ],
      LAX: [
        {
          id: "7",
          name: "In-N-Out Express - 15% Off",
          description: "California's favorite burger chain, 15% off at Terminal 3",
          image: "/innout.jpg",
        },
        {
          id: "8",
          name: "Blue Bottle Coffee - $3 Off",
          description: "Premium coffee roasters, $3 off specialty drinks",
          image: "/bluebottle.jpg",
        },
      ],
    }

    setDeals(airportDeals[airportCode as keyof typeof airportDeals] || airportDeals.YYZ)
  }

  useEffect(() => {
    // Load initial flight info
    const flightInfo = localStorage.getItem("layovr_flight_info")
    if (flightInfo) {
      const parsed = JSON.parse(flightInfo)
      const airport = parsed.layoverAirport || "YYZ"
      setCurrentAirport(airport)
      loadDealsForAirport(airport)
    } else {
      loadDealsForAirport("YYZ")
    }

    // Listen for flight info updates
    const handleFlightUpdate = (event: any) => {
      const airport = event.detail.layoverAirport || "YYZ"
      console.log("Deals page received flight update:", airport)
      setCurrentAirport(airport)
      loadDealsForAirport(airport)
    }

    window.addEventListener("flightInfoUpdated", handleFlightUpdate)
    return () => window.removeEventListener("flightInfoUpdated", handleFlightUpdate)
  }, [])

  const getAirportInfo = (code: string) => {
    const airports = {
      YYZ: { name: "Toronto Pearson", city: "Toronto, ON", weather: "31° Windy" },
      ORD: { name: "O'Hare International", city: "Chicago, IL", weather: "28° Cloudy" },
      LAX: { name: "Los Angeles International", city: "Los Angeles, CA", weather: "75° Sunny" },
    }
    return airports[code as keyof typeof airports] || airports.YYZ
  }

  const airportInfo = getAirportInfo(currentAirport)

  return (
    <div className="flex flex-col h-full max-h-[805px] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 pb-0">
          <div className="text-sm text-gray-500 mb-2">Airport Deals / Local Feed</div>

          {/* User icon in top right */}
          <div className="absolute top-7 right-7 bg-white rounded-full p-1.5 z-10 shadow-md">
            <User className="h-5 w-5" />
          </div>

          {/* Airport Info */}
          <div className="bg-white rounded-xl shadow-md p-3 mb-4">
            <p className="text-blue-600 font-medium">
              Current Airport: {currentAirport} ({airportInfo.city})
            </p>
            <p className="text-sm text-gray-500">Weather: {airportInfo.weather}</p>
          </div>

          {/* Deals List */}
          <div className="space-y-3 pb-4">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                id={Number(deal.id)}
                name={deal.name}
                description={deal.description}
                image={deal.image}
                onClick={() => router.push(`/deals/${deal.id}`)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNav activeTab="airport" />
      </div>
    </div>
  )
}

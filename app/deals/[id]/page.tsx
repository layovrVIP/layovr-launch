"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Clock, QrCode } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import QRCodeGenerator from "@/components/qr-code"
import { useEffect, useState } from "react"

export default function DealDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [deal, setDeal] = useState<any>(null)

  useEffect(() => {
    loadDealData(params.id)
  }, [params.id])

  const loadDealData = (dealId: string) => {
    const allDeals = {
      "1": {
        id: "1",
        name: "Frontera Grill",
        discount: "25% Off",
        description: "Enjoy 25% off your first order at Frontera Grill, located in Terminal 2",
        image: "/frontera-grill.jpg",
        location: "Terminal 2, Gate B12",
        hours: "6:00 AM - 10:00 PM",
        terms: "Valid for first-time customers only. Cannot be combined with other offers. Valid until end of layover.",
        code: "LAYOVR25",
      },
      "2": {
        id: "2",
        name: "Sweetgreen",
        discount: "$5 Off",
        description: "Get $5 off your first order at Sweetgreen, near gate L11",
        image: "/sweetgreen.jpg",
        location: "Terminal 1, Gate L11",
        hours: "7:00 AM - 9:00 PM",
        terms: "Minimum order $15. Valid for salads and bowls only. One use per customer.",
        code: "SWEET5",
      },
      "3": {
        id: "3",
        name: "Sixt Car Rental",
        discount: "$30 Off",
        description: "Receive $30 off your next Sixt vehicle rental, over 800 locations available",
        image: "/sixt-car.jpg",
        location: "Ground Transportation",
        hours: "24/7 Available",
        terms: "Valid for rentals over $100. Must present at time of rental. Valid for 30 days.",
        code: "SIXT30",
      },
      "4": {
        id: "4",
        name: "Garrett Popcorn",
        discount: "20% Off",
        description: "Chicago's famous popcorn with 20% off your order at Terminal 1",
        image: "/garrett-popcorn.jpg",
        location: "Terminal 1, Gate B8",
        hours: "6:00 AM - 11:00 PM",
        terms: "Valid on all popcorn varieties. Cannot be combined with other offers.",
        code: "GARRETT20",
      },
      "5": {
        id: "5",
        name: "Pequod's Pizza",
        discount: "$10 Off",
        description: "Authentic Chicago deep dish pizza, $10 off orders over $30",
        image: "/pequods-pizza.jpg",
        location: "Terminal 2, Gate F12",
        hours: "11:00 AM - 10:00 PM",
        terms: "Minimum order $30. Valid for dine-in and takeout. One use per customer.",
        code: "PEQUODS10",
      },
      "6": {
        id: "6",
        name: "Avis Car Rental",
        discount: "$25 Off",
        description: "Rent a car in Chicago with $25 off weekend rentals",
        image: "/avis-rental.jpg",
        location: "Ground Transportation",
        hours: "24/7 Available",
        terms: "Valid for weekend rentals only. Must present at time of rental.",
        code: "AVIS25",
      },
    }

    setDeal(allDeals[dealId as keyof typeof allDeals])
  }

  if (!deal) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-500">Deal not found</p>
          <button onClick={() => router.back()} className="mt-4 text-blue-500">
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const qrData = JSON.stringify({
    dealId: deal.id,
    code: deal.code,
    discount: deal.discount,
    location: deal.location,
    timestamp: new Date().toISOString(),
  })

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white">
      <div className="p-4 flex-1 pb-[100px]">
        {/* Header */}
        <div className="flex items-center mb-4">
          <button
            onClick={() => router.back()}
            className="bg-white rounded-full p-2 shadow-md mr-3 hover:scale-105 transition-transform"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold">Deal Details</h1>
        </div>

        {/* Deal Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-6">
          <img src={deal.image || "/placeholder.svg"} alt={deal.name} className="w-full h-48 object-cover" />

          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{deal.name}</h2>
              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-lg">
                {deal.discount}
              </span>
            </div>

            <p className="text-gray-600 mb-4">{deal.description}</p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">{deal.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">{deal.hours}</span>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center mb-6">
              <QrCode className="h-6 w-6 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-3">Scan to Redeem</h3>
              <div className="bg-white p-4 rounded-xl inline-block">
                <QRCodeGenerator value={qrData} size={200} />
              </div>
              <p className="text-sm text-gray-600 mt-3">Show this QR code to the cashier to redeem your discount</p>
              <div className="bg-blue-100 rounded-lg p-3 mt-4">
                <p className="text-sm font-medium text-blue-800">Promo Code: {deal.code}</p>
              </div>
            </div>

            {/* Terms */}
            <div className="bg-yellow-50 rounded-xl p-4">
              <h4 className="font-medium text-yellow-800 mb-2">Terms & Conditions</h4>
              <p className="text-sm text-yellow-700">{deal.terms}</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav activeTab="airport" />
    </div>
  )
}

"use client"

import { QrCode } from "lucide-react"

interface DealCardProps {
  id: number
  name: string
  description: string
  image: string
  onClick?: () => void
}

export default function DealCard({ id, name, description, image, onClick }: DealCardProps) {
  return (
    <div
      className="bg-white rounded-xl shadow-sm p-3 flex items-center cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.01] relative border border-gray-100"
      onClick={onClick}
    >
      <img
        src={image || "/placeholder.svg?height=48&width=48"}
        alt={name}
        className="h-12 w-12 rounded-md mr-3 object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm text-gray-900 truncate">{name}</h3>
        <p className="text-xs text-gray-600 line-clamp-2">{description}</p>
      </div>
      <div className="absolute top-2 right-2 bg-blue-100 rounded-full p-1.5 flex-shrink-0">
        <QrCode className="h-3 w-3 text-blue-600" />
      </div>
    </div>
  )
}

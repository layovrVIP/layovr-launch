"use client"

import { Star, Clock, MapPin, Tag } from "lucide-react"
import type { Deal } from "@/data/deals"

interface PremiumCardProps {
  deal: Deal
  onClick?: () => void
  className?: string
}

export default function PremiumCard({ deal, onClick, className = "" }: PremiumCardProps) {
  const getCategoryColor = (category: Deal["category"]) => {
    switch (category) {
      case "food":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
      case "retail":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400"
      case "transport":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
      case "lounge":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
      case "service":
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getDiscountColor = () => {
    const discountValue = Number.parseInt(deal.discount.replace(/[^\d]/g, ""))
    if (discountValue >= 30) return "bg-red-500"
    if (discountValue >= 20) return "bg-orange-500"
    return "bg-blue-500"
  }

  return (
    <div
      className={`bg-card border-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden group ${className}`}
      onClick={onClick}
    >
      {/* Image with overlay */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={deal.image || "/placeholder.svg?height=128&width=256"}
          alt={deal.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = "/placeholder.svg?height=128&width=256&text=" + encodeURIComponent(deal.name.charAt(0))
          }}
        />

        {/* Discount badge */}
        <div
          className={`absolute top-3 right-3 ${getDiscountColor()} text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg`}
        >
          {deal.discount}
        </div>

        {/* Category badge */}
        <div
          className={`absolute top-3 left-3 ${getCategoryColor(deal.category)} px-2 py-1 rounded-full text-xs font-medium capitalize`}
        >
          {deal.category}
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-contrast text-sm line-clamp-1">{deal.name}</h3>
          <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs text-muted font-medium">{deal.rating}</span>
          </div>
        </div>

        <p className="text-xs text-muted line-clamp-2 mb-3">{deal.description}</p>

        {/* Location and hours */}
        <div className="space-y-1 mb-3">
          <div className="flex items-center space-x-1">
            <MapPin className="h-3 w-3 text-muted flex-shrink-0" />
            <span className="text-xs text-muted truncate">{deal.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3 text-muted flex-shrink-0" />
            <span className="text-xs text-muted">{deal.hours}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {deal.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              <Tag className="h-2 w-2 mr-1" />
              {tag}
            </span>
          ))}
        </div>

        {/* Popularity indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${deal.popularity}%` }}
              />
            </div>
            <span className="text-xs text-muted">{deal.popularity}%</span>
          </div>
          <span className="text-xs text-muted">{deal.reviews} reviews</span>
        </div>
      </div>
    </div>
  )
}

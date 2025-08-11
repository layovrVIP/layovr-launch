"use client"

import { useState } from "react"

interface LocationData {
  latitude: number
  longitude: number
  airport?: string
  city?: string
}

export function useLocation() {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const detectAirport = async (lat: number, lng: number): Promise<string> => {
    // Mock airport detection based on coordinates
    // In real app, use airport API or geofencing
    const airports = [
      { code: "YYZ", lat: 43.6777, lng: -79.6248, name: "Toronto Pearson" },
      { code: "ORD", lat: 41.9742, lng: -87.9073, name: "O'Hare International" },
      { code: "LAX", lat: 33.9425, lng: -118.4081, name: "Los Angeles International" },
      { code: "JFK", lat: 40.6413, lng: -73.7781, name: "John F. Kennedy International" },
    ]

    // Find closest airport (simplified distance calculation)
    let closest = airports[0]
    let minDistance = Math.abs(lat - closest.lat) + Math.abs(lng - closest.lng)

    for (const airport of airports) {
      const distance = Math.abs(lat - airport.lat) + Math.abs(lng - airport.lng)
      if (distance < minDistance) {
        minDistance = distance
        closest = airport
      }
    }

    return closest.code
  }

  const getCurrentLocation = async () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        })
      })

      const { latitude, longitude } = position.coords
      const airport = await detectAirport(latitude, longitude)

      setLocation({
        latitude,
        longitude,
        airport,
      })
    } catch (err) {
      setError("Unable to get location")
    } finally {
      setLoading(false)
    }
  }

  return { location, loading, error, getCurrentLocation }
}

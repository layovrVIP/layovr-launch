"use client"

import { useCallback } from "react"

type HapticType = "light" | "medium" | "heavy" | "selection" | "success" | "warning" | "error"

export function useHaptic() {
  const triggerHaptic = useCallback((type: HapticType = "light") => {
    if (typeof window !== "undefined" && "navigator" in window && "vibrate" in navigator) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [30],
        selection: [5],
        success: [10, 50, 10],
        warning: [20, 100, 20],
        error: [50, 100, 50],
      }

      navigator.vibrate(patterns[type])
    }
  }, [])

  return { triggerHaptic }
}

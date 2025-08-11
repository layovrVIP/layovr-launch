"use client"

import type React from "react"

import { useEffect, useState } from "react"

interface DeviceInfo {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  isIOS: boolean
  isAndroid: boolean
  browserName: string
  osName: string
  screenSize: string
  hasTouch: boolean
  orientation: "portrait" | "landscape"
}

export function useDeviceDetection(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isIOS: false,
    isAndroid: false,
    browserName: "unknown",
    osName: "unknown",
    screenSize: "unknown",
    hasTouch: false,
    orientation: "portrait",
  })

  useEffect(() => {
    const detectDevice = () => {
      const userAgent = navigator.userAgent
      const width = window.innerWidth
      const height = window.innerHeight

      // Device type detection
      const isMobile = width <= 768
      const isTablet = width > 768 && width <= 1024
      const isDesktop = width > 1024

      // OS detection
      const isIOS = /iPad|iPhone|iPod/.test(userAgent)
      const isAndroid = /Android/.test(userAgent)

      // Browser detection
      let browserName = "unknown"
      if (userAgent.includes("Chrome")) browserName = "chrome"
      else if (userAgent.includes("Firefox")) browserName = "firefox"
      else if (userAgent.includes("Safari")) browserName = "safari"
      else if (userAgent.includes("Edge")) browserName = "edge"

      // OS name
      let osName = "unknown"
      if (isIOS) osName = "ios"
      else if (isAndroid) osName = "android"
      else if (userAgent.includes("Windows")) osName = "windows"
      else if (userAgent.includes("Mac")) osName = "macos"
      else if (userAgent.includes("Linux")) osName = "linux"

      // Screen size category
      let screenSize = "small"
      if (width >= 1920) screenSize = "xl"
      else if (width >= 1280) screenSize = "large"
      else if (width >= 768) screenSize = "medium"

      // Touch capability
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0

      // Orientation
      const orientation = height > width ? "portrait" : "landscape"

      setDeviceInfo({
        isMobile,
        isTablet,
        isDesktop,
        isIOS,
        isAndroid,
        browserName,
        osName,
        screenSize,
        hasTouch,
        orientation,
      })
    }

    detectDevice()
    window.addEventListener("resize", detectDevice)
    window.addEventListener("orientationchange", detectDevice)

    return () => {
      window.removeEventListener("resize", detectDevice)
      window.removeEventListener("orientationchange", detectDevice)
    }
  }, [])

  return deviceInfo
}

export default function DeviceDetector({ children }: { children: React.ReactNode }) {
  const deviceInfo = useDeviceDetection()

  // Add device classes to body for CSS targeting
  useEffect(() => {
    const body = document.body
    const classes = [
      deviceInfo.isMobile ? "mobile" : "",
      deviceInfo.isTablet ? "tablet" : "",
      deviceInfo.isDesktop ? "desktop" : "",
      deviceInfo.isIOS ? "ios" : "",
      deviceInfo.isAndroid ? "android" : "",
      deviceInfo.hasTouch ? "touch" : "no-touch",
      `orientation-${deviceInfo.orientation}`,
      `screen-${deviceInfo.screenSize}`,
    ].filter(Boolean)

    classes.forEach((cls) => body.classList.add(cls))

    return () => {
      classes.forEach((cls) => body.classList.remove(cls))
    }
  }, [deviceInfo])

  return <>{children}</>
}

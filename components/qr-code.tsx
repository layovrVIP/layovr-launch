"use client"

import { useEffect, useRef } from "react"

interface QRCodeGeneratorProps {
  value: string
  size?: number
  level?: "L" | "M" | "Q" | "H"
}

export default function QRCodeGenerator({ value, size = 200, level = "M" }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // Simple QR code generation using a pattern
    // In a real app, you'd use a library like qrcode
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = size
    canvas.height = size

    // Clear canvas
    ctx.fillStyle = "white"
    ctx.fillRect(0, 0, size, size)

    // Generate a simple pattern based on the value
    const gridSize = 25
    const cellSize = size / gridSize

    ctx.fillStyle = "black"

    // Create a deterministic pattern based on the value
    const hash = value.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        // Create finder patterns (corners)
        if ((i < 7 && j < 7) || (i < 7 && j >= gridSize - 7) || (i >= gridSize - 7 && j < 7)) {
          if ((i < 6 && j < 6) || (i < 6 && j >= gridSize - 6) || (i >= gridSize - 6 && j < 6)) {
            if (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4)) {
              ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize)
            }
          }
        } else {
          // Data pattern based on hash
          const pattern = (hash + i * gridSize + j) % 3
          if (pattern === 0) {
            ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize)
          }
        }
      }
    }
  }, [value, size])

  return <canvas ref={canvasRef} className="border border-gray-200 rounded-lg" style={{ width: size, height: size }} />
}

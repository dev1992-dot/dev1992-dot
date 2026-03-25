"use client"

import { useEffect, useRef } from "react"

export function VhsOverlay({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const drawStatic = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height)
      const data = imageData.data
      const staticAmount = 0.03 * intensity

      for (let i = 0; i < data.length; i += 4) {
        if (Math.random() < staticAmount) {
          const val = Math.random() * 255
          data[i] = val
          data[i + 1] = val
          data[i + 2] = val
          data[i + 3] = Math.random() * 40 * intensity
        }
      }
      ctx.putImageData(imageData, 0, 0)

      // Scan lines
      ctx.fillStyle = `rgba(0, 0, 0, ${0.04 * intensity})`
      for (let y = 0; y < canvas.height; y += 2) {
        ctx.fillRect(0, y, canvas.width, 1)
      }

      // Random horizontal glitch lines
      if (Math.random() < 0.05 * intensity) {
        const y = Math.random() * canvas.height
        const h = Math.random() * 5 + 1
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.15})`
        ctx.fillRect(0, y, canvas.width, h)
      }

      // Occasional big tear
      if (Math.random() < 0.01 * intensity) {
        const y = Math.random() * canvas.height
        const h = Math.random() * 30 + 10
        ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.5 + 0.2})`
        ctx.fillRect(0, y, canvas.width, h)
      }

      animationId = requestAnimationFrame(drawStatic)
    }

    drawStatic()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [intensity])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      style={{ mixBlendMode: "screen" }}
      aria-hidden="true"
    />
  )
}

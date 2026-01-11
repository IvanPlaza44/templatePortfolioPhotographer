"use client"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"

export function HeroVisual({ image, alt }: { image: string, alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 })
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150 })

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <div 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0) }}
      className="relative flex flex-1 items-center justify-center overflow-hidden p-6 lg:p-12"
    >
      <motion.div
        className="relative aspect-[3/4] w-full max-w-lg overflow-hidden"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
        onViewportEnter={() => setIsRevealed(true)}
      >
        <motion.div
          className="absolute inset-0 z-10 origin-top bg-[#0e0e0e]"
          initial={{ scaleY: 1 }}
          animate={isRevealed ? { scaleY: 0 } : { scaleY: 1 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
        />
        <motion.img
          src={image}
          alt={alt}
          className="h-full w-full object-cover"
          initial={{ scale: 1.3 }}
          animate={isRevealed ? { scale: 1 } : { scale: 1.3 }}
          transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
        />
      </motion.div>
    </div>
  )
}
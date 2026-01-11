"use client"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRef } from "react"

export function MagneticButton({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0); const y = useMotionValue(0)
  const spring = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, spring); const springY = useSpring(y, spring)

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) {
      x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3)
      y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3)
    }
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ x: springX, y: springY }}
      className={`group relative border border-white/20 px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:border-[#c9a962] ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <motion.div className="absolute inset-0 bg-[#c9a962]/10" initial={{ x: "-100%" }} whileHover={{ x: 0 }} />
    </motion.button>
  )
}
"use client"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useState } from "react"
import { MagneticButton } from "./MagneticButton"

export function Hero({ content }: { content: any }) {
  const [isRevealed, setIsRevealed] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)
  
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5])

  return (
    <section 
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - rect.left) / rect.width - 0.5)
        y.set((e.clientY - rect.top) / rect.height - 0.5)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      className="relative flex min-h-screen flex-col lg:flex-row bg-[#050505] overflow-hidden"
    >
      <div className="flex flex-1 flex-col justify-center px-10 lg:px-20 z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4 block">
            {content.tagline}
          </span>
          <h1 className="text-[clamp(3rem,8vw,7rem)] font-serif text-white leading-[0.9] tracking-tight">
            {content.firstName} <br /> 
            <span className="italic text-[#c9a962]">{content.lastName}</span>
          </h1>
          <p className="text-gray-400 mt-8 max-w-sm text-sm leading-relaxed font-sans">
            {content.description}
          </p>
          <div className="mt-12 flex items-center gap-8">
            <MagneticButton>{content.buttonView}</MagneticButton>
            <motion.a 
              href="#contact" 
              whileHover={{ x: 5 }}
              className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
            >
              {content.buttonContact}
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 relative flex items-center justify-center p-10 z-10">
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
          onViewportEnter={() => setIsRevealed(true)}
          className="relative aspect-[3/4] w-full max-w-md overflow-hidden shadow-2xl"
        >
   
          <motion.div 
            initial={{ scaleY: 1 }}
            animate={isRevealed ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="absolute inset-0 z-10 bg-[#050505] origin-top" 
          />
          
          <motion.img 
            src={content.image} 
            alt="Hero Portrait"
            initial={{ scale: 1.2 }}
            animate={isRevealed ? { scale: 1 } : { scale: 1.2 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full w-full object-cover" 
          />
      
          <div className="absolute inset-0 pointer-events-none bg-white/[0.02]" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-600">Scroll</span>
        <motion.div 
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-px h-20 bg-gradient-to-b from-gray-600 to-transparent" 
        />
      </motion.div>
    </section>
  )
}
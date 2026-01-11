"use client"
import { motion } from "framer-motion"

export function GalleryImage({ image }: { image: any }) {
  return (
    <div className="group relative h-full w-full cursor-pointer overflow-hidden bg-muted">
      <motion.img
        src={image.src}
        alt={image.title}
        className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform duration-500 ease-out group-hover:translate-y-0 md:p-6">
        <span className="mb-1 block font-sans text-[10px] uppercase tracking-[0.2em] text-[#c9a962]">
          {image.category}
        </span>
        <h3 className="font-serif text-lg font-light text-white md:text-xl">{image.title}</h3>
      </div>
    </div>
  )
}
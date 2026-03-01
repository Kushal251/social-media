// app/loading.tsx
"use client"
import { motion } from "motion/react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Glowing Ring */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-purple-600/40" />
          <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-t-purple-500 border-transparent animate-spin" />
        </div>

        {/* Text */}
        <p className="text-zinc-400 text-sm tracking-wide">
          Loading Unseen...
        </p>
      </motion.div>
    </div>
  )
}
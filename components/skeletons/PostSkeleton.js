"use client"

import { motion } from "motion/react"
import { GlassCard } from "@/components/landingPage/GlassCard"

export const PostSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-5"
    >
      <GlassCard
        className="p-4 sm:p-6 border border-white/5 overflow-hidden relative"
        hoverEffect={false}
      >
        <div className="animate-pulse space-y-4">

          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800" />
            <div className="flex flex-col gap-2">
              <div className="h-3 w-32 bg-zinc-800 rounded-md" />
              <div className="h-2 w-20 bg-zinc-800 rounded-md" />
            </div>
          </div>

          {/* Content lines */}
          <div className="space-y-2">
            <div className="h-3 bg-zinc-800 rounded-md w-full" />
            <div className="h-3 bg-zinc-800 rounded-md w-5/6" />
            <div className="h-3 bg-zinc-800 rounded-md w-2/3" />
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-white/5 flex gap-6">
            <div className="h-4 w-10 bg-zinc-800 rounded-md" />
            <div className="h-4 w-10 bg-zinc-800 rounded-md" />
            <div className="h-4 w-10 bg-zinc-800 rounded-md" />
          </div>

        </div>

        {/* Shimmer overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="shimmer" />
        </div>

      </GlassCard>
    </motion.div>
  )
}
"use client"

import { motion } from "motion/react"
import { GlassCard } from "@/components/landingPage/GlassCard"

export const ProfileHeaderSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-6"
    >
      <GlassCard
        className="relative border-white/5 max-md:rounded-none overflow-hidden"
        hoverEffect={false}
      >
        <div className="sm:px-4 sm:pb-8 flex flex-col px-2 py-4 gap-6">
          <div className="animate-pulse space-y-6">

            {/* Top section */}
            <div className="flex gap-4 w-full">

              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-zinc-800" />

              {/* Stats */}
              <div className="flex-1 flex justify-between items-center gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="h-6 w-12 bg-zinc-800 rounded-md" />
                    <div className="h-3 w-16 bg-zinc-800 rounded-md" />
                  </div>
                ))}
              </div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <div className="h-5 w-40 bg-zinc-800 rounded-md" />
              <div className="h-3 w-28 bg-zinc-800 rounded-md" />
            </div>

            {/* Bio */}
            <div className="space-y-2 max-w-lg">
              <div className="h-3 w-full bg-zinc-800 rounded-md" />
              <div className="h-3 w-5/6 bg-zinc-800 rounded-md" />
              <div className="h-3 w-2/3 bg-zinc-800 rounded-md" />
            </div>

            {/* Button */}
            <div className="h-10 w-40 bg-zinc-800 rounded-full" />

          </div>
        </div>

        {/* Shimmer */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="shimmer" />
        </div>
      </GlassCard>
    </motion.div>
  )
}
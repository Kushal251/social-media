"use client"

import { GlassCard } from "@/components/landingPage/GlassCard"

export const ProfileHeaderSkeleton = () => {
  return (
    <div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-6"
    >
      <GlassCard
        className="relative border-white/5 max-md:rounded-none overflow-hidden"
        hoverEffect={false}
      >
        <div className="sm:px-4 sm:pb-8 flex flex-col px-2 py-4 gap-6 animate-pulse">

          {/* Avatar + Name */}
          <div className="flex gap-4 items-center">

            {/* Avatar */}
            <div className="sm:w-24 sm:h-24 w-16 h-16  rounded-full bg-zinc-800" />

            {/* Name + stats */}
            <div className="flex flex-col gap-3 w-full">

              {/* Name */}
              <div className="h-5 w-36 bg-zinc-800 rounded-md" />

              {/* Stats row */}
              <div className="flex gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <div className="h-5 w-10 bg-zinc-800 rounded-md" />
                    <div className="h-3 w-16 bg-zinc-800 rounded-md" />
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2 max-w-lg">
            <div className="h-3 w-full bg-zinc-800 rounded-md" />
            <div className="h-3 w-5/6 bg-zinc-800 rounded-md" />
          </div>

          {/* Button */}
          <div className="h-10 w-full  bg-zinc-800 rounded-full" />

        </div>

        {/* Shimmer */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="shimmer" />
        </div>
      </GlassCard>
    </div>
  )
}
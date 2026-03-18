"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { ReputationBadge } from "@/components/ReputationBadge"
import { useRouter } from "next/navigation"



export const SmallProfileCard = ({
  id,
  username,
  image,
  name
}) => {
  const router = useRouter()
  return (
    <button
      onTouchStart={() => router.prefetch(`/user/@${username}`)}
      className="p-4 flex flex-col cursor-pointer min-w-37 lg:min-w-45 items-center  justify-between bg-[#282933]/50 rounded-lg sm:rounded-2xl    gap-2 border-white/10 hover:border-purple-500/40 transition"
      onClick={() => router.push(`/user/@${username}`)}
    >
      
       <ReputationBadge score={100} size="xxl" imagesrc={image}/>
      

      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm font-semibold text-white truncate">
         {name}
        </p>
        {/* <p className="text-xs text-gray-400">
          @{username}
        </p> */}
      </div>

      <div
      
        className="text-xs px-3 py-1 w-full rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 transition"
      >
        Follow
      </div>
    </button>
  )
}
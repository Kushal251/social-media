"use client"



import { Pizza, PlusCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useModal } from "@/context/ModalContext"
export function EmptyFeedCard() {
   const {  openCreate } = useModal()



  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full flex flex-col gap-2 justify-center rounded-lg sm:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-2 sm:p-6 text-center"
    >
      <h2 className="text-xl flex items-center justify-center gap-1 font-semibold text-white ">
        No posts yet    <Pizza className="w-5 h-5"/>...
      </h2>

      <p className="text-[12px] sm:text-sm text-zinc-400 mb-2 sm:mb-3">
        Be the first one to start the conversation.
        Your voice stays anonymous.
      </p>

      <button
       onClick={() => openCreate({mode:"create"})}
        className="bg-purple-600 p-2 sm:p-3 self-center text-xs sm:text-sm sm:w-60  rounded-full flex items-center font-semibold justify-center gap-1 hover:bg-purple-700 active:scale-90 transition delay-90"
      >
        <PlusCircle className="h-5 w-5" />
        Create Your  Post
      </button>
    </motion.div>
  )
}
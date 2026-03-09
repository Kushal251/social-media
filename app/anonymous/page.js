"use client"

import { motion } from "motion/react"
import { EyeOff, Shield, MessageSquare, Sparkles } from "lucide-react"
import { GlassCard } from "@/components/landingPage/GlassCard"
import Link from "next/link"
import { useModal } from "@/context/ModalContext"

export default function AnonymousPage() {
    const {openCreate} = useModal();
  return (
    <div className="min-h-screen bg-[#0B0B12] text-zinc-100 flex  justify-center px-4 py-6">

      <div className="w-full max-w-2xl">

        <GlassCard className="p-5 border-white/5">

          {/* Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center  mb-3 sm:mb-6"
          >
            <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center">
              <EyeOff className="w-10 h-10 text-purple-400" />
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-center mb-2">
            Anonymous User
          </h1>

          <p className="text-zinc-400 text-center mb-8">
            This identity is intentionally hidden.
          </p>

          {/* Explanation */}
          <div className="space-y-6">

            <div className="flex gap-4">
              <Shield className="text-purple-400 w-5 h-5 mt-1" />
              <div>
                <h3 className="font-semibold">Privacy First</h3>
                <p className="text-zinc-400 text-sm">
                  When a post is marked as anonymous, the author's identity is hidden.
                  This keeps the focus on the message rather than the person.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MessageSquare className="text-purple-400 w-5 h-5 mt-1" />
              <div>
                <h3 className="font-semibold">Honest Conversations</h3>
                <p className="text-zinc-400 text-sm">
                  Anonymous posts allow people to ask questions, share opinions,
                  and talk about personal experiences without fear of judgment.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Sparkles className="text-purple-400 w-5 h-5 mt-1" />
              <div>
                <h3 className="font-semibold">Your Voice Still Matters</h3>
                <p className="text-zinc-400 text-sm">
                  Not every idea needs a name attached to it.
                  Sometimes the most meaningful conversations happen anonymously.
                </p>
              </div>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center gap-4">

            <p className="text-zinc-400 text-sm text-center">
              Want to share something but prefer to stay anonymous?
            </p>

            <button
                onClick={() => openCreate("create")}
              className="px-6 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all active:scale-95"
            >
              Create Anonymous Post
            </button>

          </div>

        </GlassCard>

      </div>

    </div>
  )
}
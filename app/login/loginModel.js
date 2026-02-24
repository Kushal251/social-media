"use client"

import { motion, AnimatePresence } from "motion/react"
import { signIn } from "next-auth/react"
import { X } from "lucide-react"
import LoginBtn from "./login-btn"

export default function LoginModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0  bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
           
            className="fixed inset-0  flex items-center justify-center z-50"
          >
            <div className="w-[380px] m bg-[#111118] border border-white/10  rounded-xl sm:rounded-2xl p-6 shadow-2xl relative">

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X size={18} />
              </button>

              <h2 className="text-xl font-semibold text-white mb-2">
                Join Unseen
              </h2>

              <p className="text-sm text-zinc-400 mb-6">
                Login to react, post, and build your reputation.
              </p>

              {/* Google */}
              <button
                onClick={() => signIn("google")}
                className="w-full mb-3 py-2.5 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition"
              >
                Continue with Google
              </button>

              {/* GitHub */}
              {/* <button
                onClick={() => signIn("github")}
                className="w-full py-2.5 rounded-xl bg-zinc-800 text-white font-medium hover:bg-zinc-700 transition"
              >
                Continue with GitHub
              </button> */}
              <LoginBtn/>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
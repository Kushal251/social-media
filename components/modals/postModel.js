"use client"

import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { X } from "lucide-react"
import axios from "axios"
import { useRouter } from "next/navigation"
import LoginModal from "../../app/login/loginModel"
import { useSession } from "next-auth/react"
import PostLimitModal from "./PostLimitModal"
export default function PostModal({ mode = "create", post, onClose, setposts }) {

  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState(post?.content || "")
  const [anonymous, setAnonymous] = useState(post?.userHide || false)
  const [showLimitModal, setShowLimitModal] = useState(false)
  const router = useRouter()
  const { data: session } = useSession()
  const [showLogin, setShowLogin] = useState(false)
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])




  const handleSubmit = async () => {
    if (!session) {
      setShowLogin(true)
      return
    }

    if (!content.trim()) return

    setLoading(true)

    try {
      if (mode === "edit") {
        await axios.put(`/api/post/${post.id}/edit`, {
          content,
          anonymous,
        })
        if (setposts) {
          setposts(prev => prev.map(p => p.id === post.id ? { ...p, content, userHide: anonymous } : p))

        }
        window.location.reload()
      } else {
        await axios.post("/api/post/create", {
          content,
          anonymous,
        })
      }

      onClose()

    } catch (error) {

      if (error.response?.data?.error === "LIMIT_REACHED") {
        setShowLimitModal(true)
        //  onClose()


        return
      }

      console.log(error);

      alert("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed  h-full inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm">

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full h-[calc(100%-128px)] max-w-lg bg-[#12121A] border border-white/10 rounded-2xl p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">
            {mode === "edit" ? "Edit Post" : "Create Post"}
          </h2>
          <button onClick={() => onClose()} className="p-1 rounded-full hover:bg-white/10 transition">
            <X className="w-5 h-5 text-zinc-400 hover:text-white" />
          </button>
        </div>

        {/* Textarea */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={280}
          rows={5}
          placeholder="Speak freely... no one sees the shadows 👁️"
          className="w-full bg-[#0B0B12] border border-white/10 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-600"
        />

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">

          {/* Anonymous toggle */}
          <div className="flex items-center justify-between mt-4">

            <div className="flex items-center gap-3">

              <span className={`text-sm font-medium transition ${anonymous ? "text-purple-400" : "text-zinc-400"}`}>
                {anonymous ? "Be Safe" : "Safe Mode"}
              </span>

              <button
                type="button"
                onClick={() => setAnonymous(!anonymous)}
                className={`relative w-12 h-6 rounded-full transition-all duration-300 ${anonymous ? "bg-purple-600" : "bg-zinc-700"
                  }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${anonymous ? "translate-x-6" : ""
                    }`}
                />
              </button>

            </div>
          </div>


          {/* Character counter */}
          <span className={`text-xs ${content.length > 250 ? "text-yellow-400" : "text-zinc-500"}`}>
            {content.length}/280
          </span>
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={!content.trim() || loading}
          className="w-full mt-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 transition text-white font-medium disabled:opacity-50"
        >
          {loading
            ? mode === "edit"
              ? "Updating..."
              : "Posting..."
            : mode === "edit"
              ? "Update"
              : "Post"}
        </button>

      </motion.div>
      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          isOpen={showLogin}
          onClose={() => onClose()} />
      )}
      {/* Post Limit Modal */}
      {showLimitModal && (
        <PostLimitModal
          onClose={() => setShowLimitModal(false)}
        />
      )}
    </div>
  )
}

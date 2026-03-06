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
  const [showCollege, setShowCollege] = useState(post?.showCollege || false)
  const [showBranch, setShowBranch] = useState(post?.showBranch || false)
  const [showYear, setShowYear] = useState(post?.showYear || false)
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
          showCollege,
          showBranch,
          showYear
        })
        if (setposts) {
          setposts(prev => prev.map(p => p.id === post.id ? { ...p, content, userHide: anonymous } : p))

        }
        window.location.reload()
      } else {
        await axios.post("/api/post/create", {
          content,
          anonymous,
          showCollege,
          showBranch,
          showYear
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
        <div className="flex flex-col items-center justify-end mt-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={280}
            rows={5}
            placeholder="Speak freely... no one sees the shadows 👁️"
            className="w-full  bg-[#0B0B12]border border-white/10 rounded-xl p-4  text-white resize-none placeholder:text-zinc-500focus:outline-none focus:ring-2  focus:ring-purple-600/40"
          />
          <div className="flex self-end mt-2">
            <span className={`text-xs ${content.length > 250 ? "text-yellow-400" : "text-zinc-500"}`}>
              {content.length}/280
            </span>
          </div>
        </div>

        {/* Footer */}


        {/* Anonymous toggle */}
        <div className="flex flex-col justify-center mt-4">

          <div className="flex items-center justify-between mt-4 border border-white/5 rounded-xl p-3 bg-white/5">

            <div>
              <p className="text-sm text-white font-medium">
                Safe Mode
              </p>
              <p className="text-xs text-zinc-400">
                Hide your identity on this post
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAnonymous(!anonymous)}
              className={`relative w-11 h-6 rounded-full transition ${anonymous ? "bg-purple-600" : "bg-zinc-700"
                }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition ${anonymous ? "translate-x-5" : ""
                  }`}
              />
            </button>

          </div>

          <div className="mt-4 border border-white/5 rounded-xl p-4 bg-white/5 space-y-3">

            <div>
              <p className="text-sm text-white font-medium">
                Academic Context
              </p>
              <p className="text-xs text-zinc-400">
                Show optional academic info on this post
              </p>
            </div>

            <div className="flex gap-3 flex-wrap">

              <button
                onClick={() => setShowCollege(!showCollege)}
                className={`px-3 py-1 text-xs rounded-full border transition
                ${showCollege ? "bg-purple-600/20 border-purple-500 text-purple-300" : "border-white/10 text-zinc-400"}`}
              >
                College
              </button>

              <button
                onClick={() => setShowBranch(!showBranch)}
                className={`px-3 py-1 text-xs rounded-full border transition
                  ${showBranch ? "bg-purple-600/20 border-purple-500 text-purple-300" : "border-white/10 text-zinc-400"}`}
              >
                Branch
              </button>

              <button
                onClick={() => setShowYear(!showYear)}
                className={`px-3 py-1 text-xs rounded-full border transition
                 ${showYear ? "bg-purple-600/20 border-purple-500 text-purple-300" : "border-white/10 text-zinc-400"}`}
              >
                Year
              </button>

            </div>

          </div>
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

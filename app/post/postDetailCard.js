"use client"

import { motion } from "motion/react"
import {
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  MessageSquare,
  Flag
} from "lucide-react"
import { GlassCard } from "@/components/landingPage/GlassCard"
import { ReputationBadge } from "../../components/ReputationBadge"
import { useState, useRef, useEffect } from "react"
import { formatPostTime } from "@/src/utils/formatPostTime"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useModal } from "@/context/ModalContext"
import axios from "axios"
import PostModal from "@/components/modals/postModel"

export default function PostDetailCard({ post, comments }) {
  const { data: session } = useSession()
  const { openLogin, openConfirm } = useModal()
  const router = useRouter()
  const [liked, setLiked] = useState(post?.reactions && post?.reactions[0]?.type === "LIKE")
  const [disliked, setDisliked] = useState(post?.reactions && post?.reactions[0]?.type === "DISLIKE")
  const [likecount, setLikeCount] = useState(post?.likes || 0)

  const [openEdit, setOpenEdit] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  const isOwner = session?.user?.id === post?.user?.id
  const isLoggedIn = !!session?.user

  // Close menu outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () =>
      document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`/api/post/${post.id}/delete`, {
        withCredentials: true,
      })

      if (res.status === 200) {
        router.push("/")
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleReaction = async (type) => {
    if (!isLoggedIn) return openLogin()
    if (type === "LIKE") {
      setLiked(prev => !prev)
      setLikeCount(prev => liked ? prev - 1 : prev + 1)
      if (disliked) setDisliked(false)
    } else if (type === "DISLIKE") {
      setDisliked(prev => !prev)
      if (liked) setLiked(false)
      
    }


    try {
      await axios.post(`/api/post/${post.id}/reaction`, { type })
      router.refresh()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <GlassCard
          className=" p-3 sm:p-6 border border-white/5 max-md:rounded-md hover:border-purple-500/20 transition-all duration-300"
          hoverEffect={false}
        >
          <div className="flex flex-col gap-3 sm:gap-6">

            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">

                {/* Avatar */}
                <button
                  disabled={post?.userHide}
                  onClick={() =>
                    router.push(`/user/@${post?.user?.username}`)
                  }
                >
                  <ReputationBadge
                    score={post?.reputation || 100}
                    size="lg"
                    imagesrc={post?.user?.image}
                  />
                </button>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <button
                      disabled={post?.userHide}
                      onClick={() =>
                        router.push(`/user/@${post?.user?.username}`)
                      }
                      className="font-semibold text-zinc-100 hover:text-purple-400 transition"
                    >
                      {post?.user?.name}
                    </button>

                    {post?.userHide && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        Anonymous
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-zinc-500">
                    @{post?.user?.username || "unknown"} • posted{" "}
                    {formatPostTime(post.createdAt)}
                  </span>
                </div>
              </div>

              {/* Menu */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="text-zinc-500 hover:text-white transition"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl bg-zinc-900 backdrop-blur-xl border border-white/10 shadow-xl p-1 z-50">

                    {isOwner && (
                      <>
                        <button
                          onClick={() => setOpenEdit(true)}
                          className="menu-item"
                        >
                          Edit Post
                        </button>

                        <button
                          onClick={() =>
                            openConfirm({
                              title: "Delete Post",
                              message:
                                "Are you sure? This action cannot be undone.",
                              onConfirm: handleDelete,
                            })
                          }
                          className="menu-item text-red-400"
                        >
                          Delete Post
                        </button>
                      </>
                    )}

                    {!isOwner && isLoggedIn && (
                      <>
                        <button
                          onClick={() =>
                            router.push(`/user/@${post?.user?.username}`)
                          }
                          className="menu-item"
                        >
                          View Profile
                        </button>
                        <button className="menu-item text-red-400">
                          Report
                        </button>
                      </>
                    )}

                    {!isLoggedIn && (
                      <button
                        onClick={() => openLogin()}
                        className="menu-item text-purple-400"
                      >
                        Login to interact
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Content */}


            <div className="max-w-2xl md:pl-12 space-y-1">
              <p
                className={` text-zinc-200 text-sm sm:text-base font-medium whitespace-pre-line leading-relaxed break-words`}
              >
                {post.content}
              </p>
            </div>

            {/* Footer */}
            <div className=" pt-2 sm:pt-4 border-t border-white/5 flex items-center justify-between">

              <div className="flex items-center gap-6 sm:gap-8">

                {/* Like */}
                <button
                  onClick={() => handleReaction("LIKE")}
                  className={`flex items-center gap-1.5 transition ${liked
                      ? "text-purple-500"
                      : "text-zinc-500 hover:text-purple-500"
                    }`}
                >
                  <ThumbsUp
                    className={`w-5 h-5 ${liked
                        ? "fill-purple-500"
                        : ""
                      }`}
                  />
                  <span>{likecount}</span>
                </button>

                {/* Dislike */}
                <button
                  onClick={() => handleReaction("DISLIKE")}
                  className={`flex items-center gap-1.5 transition ${disliked
                      ? "text-purple-500"
                      : "text-zinc-500 hover:text-purple-500"
                    }`}
                >
                  <ThumbsDown
                    className={`w-5 h-5 ${disliked
                        ? "fill-purple-500"
                        : ""
                      }`}
                  />
                </button>

                {/* Comment count */}
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <MessageSquare className="w-5 h-5" />
                  <span>{comments || 0}</span>
                </div>
              </div>

              {/* Report Icon */}
              <button className="text-zinc-500 hover:text-red-500 transition">
                <Flag className="w-5 h-5" />
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {openEdit && (
        <PostModal
          mode="edit"
          post={post}
          onClose={() => setOpenEdit(false)}
        />
      )}
    </>
  )
}
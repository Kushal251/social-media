"use client"

import { motion } from "motion/react"
import {
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  MessageSquare,
  Flag,
  Forward,
  ArrowBigUpDash,
  ArrowBigDownDash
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
import SharePosts from "@/components/ui/sharePosts"
import { toPng } from "html-to-image"

export default function PostDetailCard({ post }) {
  const { data: session } = useSession()
  const { openLogin, openConfirm } = useModal()
  const router = useRouter()
  const [liked, setLiked] = useState(post?.userReaction && post?.userReaction === "LIKE")
  const [disliked, setDisliked] = useState(post?.userReaction && post?.userReaction === "DISLIKE")
  const [likecount, setLikeCount] = useState(post?.likes || 0)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [reactionLoading, setReactionLoading] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const isLoggedIn = !!session?.user
  const [sharing, setSharing] = useState(false)
  const shareRef = useRef(null)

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
      setDeleteLoading(true)

      const res = await axios.delete(`/api/post/${post.id}/delete`, {
        withCredentials: true,
      })

      if (res.status === 200) {
        router.push("/")
      }
    } catch (err) {
      console.error(err)
    } finally {
      setDeleteLoading(false)
    }
  }



  const handleReaction = async (type) => {
    if (!isLoggedIn) return openLogin()
    setReactionLoading(true)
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
    } catch (err) {
      console.error(err)
    } finally {
      setReactionLoading(false)
    }
  }
  const handleShare = async () => {
    try {
      setSharing(true)

      if (!shareRef.current) return
      const dataUrl = await toPng(shareRef.current, {
        pixelRatio: 5
      })


      const file = await (await fetch(dataUrl)).blob()

      const shareFile = new File([file], "unseen-post.png", { type: "image/png" })

      if (navigator.share && navigator.canShare?.({ files: [shareFile] })) {

        await navigator.share({
          title: "Unseen Post",
          text: "Check this post on Unseen",
          files: [shareFile],
        })

      } else {

        await navigator.clipboard.writeText(
          `${window.location.origin}/post/${post.id}`
        )

        alert("Link copied to clipboard")

      }

    } catch (err) {
      console.error(err)

    } finally {
      setSharing(false)
    }
  }
  // scroll to top on post change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [post.id]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        className=" relative"
      >
        {/* if post is deleting and deleteLoading is true give overlay loading circle with blur bg */}
        {deleteLoading && (
          <div className="absolute inset-0 bg-black  flex items-center justify-center z-10">
            <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>

          </div>
        )}
        <GlassCard
          className="relative p-3 sm:p-6 border border-white/5 max-md:rounded-md hover:border-purple-500/20 transition-all duration-300"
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

                    {post?.isOwner && (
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

                    {!post?.isOwner && isLoggedIn && (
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
                  disabled={reactionLoading}
                  className={`flex items-center active:bg-gray-500 rounded-full p-2 gap-1.5 transition ${liked
                    ? "text-purple-500"
                    : "text-zinc-500 hover:text-purple-500"
                    }`}
                >

                  <ArrowBigUpDash
                    className={`w-7 h-7 ${liked
                      ? "fill-purple-500"
                      : ""
                      }`}
                  />
                  <span>{likecount}</span>
                </button>

                {/* Dislike */}
                <button
                  onClick={() => handleReaction("DISLIKE")}
                  disabled={reactionLoading}
                  className={`flex items-center active:bg-gray-500 rounded-full p-2 gap-1.5 transition ${disliked
                    ? "text-purple-500"
                    : "text-zinc-500 hover:text-purple-500"
                    }`}
                >
                  <ArrowBigDownDash
                    className={`w-7 h-7 ${disliked
                      ? "fill-purple-500"
                      : ""
                      }`}
                  />
                </button>

                {/* Comment count */}
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <MessageSquare className="w-5 h-5" />
                  <span>{post._count?.comments || 0}</span>
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-sm text-[#dbdcdf] hover:text-purple-500 transition active:bg-gray-500 rounded-full p-2"
                >
                  {sharing ? (
                    <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Forward className="w-7 h-7" />
                  )}
                </button>

              </div>

              {/* Report Icon */}
              <button className="text-zinc-500 hover:text-red-500 transition">
                <Flag className="w-5 h-5" />
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
      <div className="fixed -left-[9999px] top-0">
        <SharePosts post={post} shareRef={shareRef} />
      </div>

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
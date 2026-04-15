"use client"
import { ArrowBigDownDash, ArrowBigUpDash, Forward, MessageCircle, Repeat, Repeat1, Repeat2, Share2 } from "lucide-react"
import { toPng } from "html-to-image"
import { motion } from "motion/react"
import { Heart, MessageSquare, Flag, MoreHorizontal, ThumbsUp, ThumbsDown, MoreVertical } from "lucide-react"
import { GlassCard } from "@/components/landingPage/GlassCard"
import { ReputationBadge } from "../../components/ReputationBadge"
import { useState, useEffect, useRef, use } from "react"
import { formatPostTime } from "@/src/utils/formatPostTime"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useModal } from "@/context/ModalContext"
import axios from "axios"
import PostModal from "@/components/modals/postModel"
import { FollowButton } from "../user/followBtn"
import Badge from "@/components/ui/Badge"
import SharePosts from "@/components/ui/sharePosts"
import ReportModal from "@/components/modals/ReportModal"
export const PostCard = ({ post, handleReaction, setPosts, isFollowing }) => {
  const [expanded, setExpanded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [reposted, setReposted] = useState(post?.isReposted || false)
  const [repostCount, setRepostCount] = useState(post?.repostCount || 0)
  const [loadingRepost, setLoadingRepost] = useState(false)
  const [animate, setAnimate] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const { data: session } = useSession()
  const menuRef = useRef(null)
  const [limit, setLimit] = useState(200)
  
  const shareRef = useRef(null)
  const router = useRouter()
  // const isOwner = session?.user?.id === post?.userId 

  const isLoggedIn = !!session?.user

  const { openLogin, openConfirm, openCreate } = useModal()

  const [following, setFollowing] = useState(isFollowing)
  const [sharing, setSharing] = useState(false)



  useEffect(() => {
    const updateLimit = () => {
      if (window.innerWidth > 670) {
        setLimit(280)
      } else {
        setLimit(150)
      }
    }

    updateLimit() // run once
    window.addEventListener("resize", updateLimit)

    return () => window.removeEventListener("resize", updateLimit)
  }, [])
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEsc)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEsc)
    }
  }, [])
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`/api/post/${id}/delete`, {
        withCredentials: true
      })


      if (res.status === 200) {
        setPosts(prev => prev.filter(p => p.id !== id))
        // alert("Post deleted successfully")
      } else {
        alert("Failed to delete post")
      }
    } catch (error) {
      alert("An error occurred while deleting the post")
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
  const handleRepost = async () => {
    if (!isLoggedIn) return openLogin()
    if (loadingRepost) return

    try {
      setLoadingRepost(true)

      const res = await axios.post(`/api/post/${post.id}/repost`, {}, { withCredentials: true })

      if (res.data.reposted) {
        setAnimate(true)
        setReposted(true)
        setRepostCount(prev => prev + 1)
      } else {
        setReposted(false)
        setRepostCount(prev => prev - 1)
      }
    } catch (err) {
      console.error("Repost error:", err)
     
    } finally {
      setLoadingRepost(false)
      setTimeout(() => setAnimate(false), 400)
    }
  }
  // const isLong = post.content.length > limit

  // const displayText = expanded
  //   ? post.content
  //   : post.content.slice(0, limit)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-sm:mb-1"

    >
      <GlassCard
        className=" px-0 py-3 border-0 max-sm:rounded-none  hover:scale-102 transition-all duration-300 overflow-hidden"
        hoverEffect={false}
      >
        <div className="flex  flex-col gap-2">
          {/* Header */}
          <div className="flex px-4 items-start justify-between ">
            <div className="flex flex-col gap-2">

              {/* Name + Anonymous */}

              <div className="flex items-center gap-2 ">
                {/* Avatar */}
                <button disabled={post?.userHide} onClick={() => router.push(`/user/@${post?.user?.username}`)} className="flex-shrink-0 cursor-pointer">
                  <ReputationBadge
                    score={post?.reputation || 100}
                    size="sm"
                    imagesrc={post?.user?.image}
                  />
                </button>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button disabled={post?.userHide} onClick={() => router.push(`/user/@${post?.user?.username}`)} className="text-[12px] sm:text-sm font-semibold text-[#dddfe6] hover:text-purple-400 transition cursor-pointer">
                      {post?.user?.username || "unknown"}
                    </button>
                    {/* follow button only for not followed  users  and annomous users can't be followed so no follow button for them  */}
                    {/* {!post?.userHide && post?.userId !== session?.user?.id && !isFollowing && (
                      <div className="max-w-40   scale-80 flex items-center gap-2 sm:gap-4  justify-center ">
                        <span className=" italic text-zinc-400">•</span>
                        <FollowButton
                          username={post?.user?.username}
                          isFollowing={isFollowing}
                          setFollowing={setFollowing}
                          following={following}

                        />
                      </div>
                    )} */}

                    {post.userHide && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-context-menu bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        Anonymous
                      </span>
                    )}

                  </div>
                  {/* Meta */}
                  <span className="text-[10px] cursor-context-menu sm:text-xs font-light  text-[#676869] sm:mt-0.3">
                    {formatPostTime(post.createdAt)}
                  </span>
                </div>

              </div>

            </div>


            {/* More Button */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="text-[#dbdcdf] cursor-pointer hover:text-white transition-colors"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl bg-zinc-900 backdrop-blur-xl border border-white/10 shadow-xl p-1 z-50 animate-in fade-in zoom-in-95 duration-100">

                  {/* OWNER MENU */}
                  {post?.isOwner && (
                    <>
                      <button onClick={() => openCreate({ mode: "edit", postData: post, setposts: setPosts })} className="menu-item">Edit Post</button>
                      <button
                        onClick={() =>
                          openConfirm({
                            title: "Delete Post",
                            message: "Are you sure you want to delete this post? This action cannot be undone.",
                            onConfirm: () => handleDelete(post.id),
                          })
                        }
                        className="menu-item "
                        style={{ color: "red" }}
                      >
                        Delete Post
                      </button>
                      {/* <button className="menu-item">Copy Link</button> */}
                    </>
                  )}

                  {/* OTHER USER */}
                  {!post?.isOwner && isLoggedIn && (
                    <>
                      <button onClick={() => router.push(`${post.userHide ? '/anonymous' : `/user/@${post?.user?.username}`}`)} className="menu-item">View Profile</button>
                      {/* <button onClick={() => openConfirm({
                        title: following ? "Unfollow User" : "Follow User",
                        message: `Are you sure you want to ${following ? "unfollow" : "follow"} @${post?.user?.username}?`,
                        onConfirm: () => setFollowing(prev => !prev),
                      })} className="menu-item">
                        {following ? "Unfollow" : "Follow"}
                      </button> */}
                      <button
                        onClick={() => {
                          setReportOpen(true)
                        }} className="menu-item text-red-400">Report</button>
                      {/* <button className="menu-item text-red-400">Block</button> */}
                      {/* <button className="menu-item">Copy Link</button> */}
                    </>
                  )}

                  {/* LOGGED OUT */}
                  {!isLoggedIn && (
                    <>
                      <button
                        onClick={() => openLogin()}
                        className="menu-item text-purple-400"
                      >
                        Login to interact
                      </button>
                    </>
                  )}

                </div>
              )}
            </div>


          </div>

          {/* Post Content */}
          <div className="w-full min-h-35  space-y-1 bg-black/50 px-4 py-2 ">
            <div className="flex gap-2  flex-wrap">

              {post.showBranch && post.user?.branch && (
                <Badge color="purple">
                  {post?.user?.branch}
                </Badge>
              )}

              {post.showYear && post.user?.year && (
                <Badge color="blue">
                  {post?.user?.year} Year
                </Badge>
              )}

              {post.showCollege && post.user?.college && (
                <Badge color="emerald">
                  {post?.user?.college}
                </Badge>
              )}

            </div>
            <p
              className={`  text-[#dddfe6] text-lg px-4 font-extrabold whitespace-pre-line leading-relaxed `}
            >
              {post.content}
            </p>

          </div>





          {/* Divider */}
          <div className="px-5 pt-2   flex items-center justify-between">

            < div className="  flex items-center gap-3 sm:gap-5" >


              {/* Like */}
              < button
                onClick={() => isLoggedIn ? handleReaction(post.id, "LIKE") : openLogin()}
                className={`flex active:bg-gray-500 rounded-full  items-center gap-1.5 text-sm transition ${post?.userReaction === "LIKE"
                  ? "text-purple-500"
                  : "text-[#dbdcdf] hover:text-purple-500"
                  }`}
              >
                <ArrowBigUpDash
                  className={`w-7 h-7 ${post?.userReaction === "LIKE" ? "fill-purple-500" : ""
                    }`}
                />
                <span>{post?.likes}</span>
              </button >
              < button
                onClick={() => isLoggedIn ? handleReaction(post.id, "DISLIKE") : openLogin()}
                className={`flex active:bg-gray-500 rounded-full  items-center gap-1.5 text-sm transition ${post?.userReaction === "DISLIKE"
                  ? "text-purple-500"
                  : "text-[#dbdcdf] hover:text-purple-500"
                  }`}
              >
                <ArrowBigDownDash
                  className={`w-7 h-7 ${post?.userReaction === "DISLIKE" ? "fill-purple-500" : ""
                    }`}
                />
                {/* <span>{post?.dislikes}</span> */}
              </button >




              {/* Comment */}
              < button onClick={() => router.push(`/post/${post.id}`)}
                onTouchStart={() => router.prefetch(`/post/${post.id}`)}
                className="flex active:bg-gray-500 rounded-full  items-center gap-1.5 text-sm text-[#dbdcdf] hover:text-blue-500 transition cursor-pointer" >
                <MessageCircle className="w-5 h-5" />
                <span>{post?._count?.comments || 0}</span>
              </button >
              <button
                onClick={handleRepost}
                disabled={loadingRepost}
                className={`flex items-center gap-1.5 text-sm transition active:bg-gray-500 rounded-full px-1.5 py-1 ${loadingRepost
                  ? "opacity-50 cursor-not-allowed"
                  : "text-[#dbdcdf]  hover:scale-105"
                  }`}
              >
                <motion.div
                  animate={{
                    rotate: animate ? 360 : 0
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {reposted ? (
                    <Repeat1 className="w-6 h-6" />
                  ) : (
                    <Repeat className="w-6 h-6" />
                  )}
                </motion.div>

                <span>{repostCount}</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 text-sm text-[#dbdcdf] hover:text-purple-500 transition active:bg-gray-500 rounded-full"
              >
                {sharing ? (
                  <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Forward className="w-7 h-7" />
                )}
              </button>


            </div >
            {/* Report */}

          </div>

        </div>

      </GlassCard>
      {/* Share Card (hidden) */}
     
      
      <div className="fixed -left-[9999px] top-0">
          <SharePosts shareRef={shareRef} post={post} />
      </div>
    
      {/* Report Modal */}
      <ReportModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        postId={post.id}
        onSuccess={() => {
          setPosts(prev => prev.filter(p => p.id !== post.id))
        }}
        
      />
    </motion.div >
  )
}


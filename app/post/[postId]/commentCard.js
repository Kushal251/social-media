import { formatPostTime } from '@/src/utils/formatPostTime'
import React, { useEffect, useRef, useState } from 'react'
import { ReputationBadge } from '@/components/ReputationBadge'
import { Heart, MoreHorizontal, MoreVertical } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useModal } from '@/context/ModalContext'
import axios from 'axios'

export default function CommentCard({ comment: initComment,loadingReaction, handleReply, handleCommentreaction, mentionReply, reply = false, glow = false }) {
    const router = useRouter()
    const { data: session } = useSession()
    const [comment, setComment] = useState(initComment)
    const [menuOpen, setMenuOpen] = useState(false)
    const [liked, setLiked] = useState(comment?.liked)
    const [likeCount, setLikeCount] = useState(comment?.likeCount || 0)
    const menuRef = useRef(null)
    const isOwner = session?.user?.id === comment?.userId
    const isLoggedIn = !!session?.user
    const { openLogin, openConfirm } = useModal()
    const [deleteLoading, setDeleteLoading] = useState(false)
    useEffect(() => {
        setComment(initComment)
        setLiked(initComment?.liked)
        setLikeCount(initComment?.likeCount || 0)
    }, [initComment])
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
    const handleDelete = (id) => {
       

        openConfirm({
            title: "Delete Comment",
            message: "Are you sure you want to delete this comment? This action cannot be undone.",
            onConfirm: async () => {
                setDeleteLoading(true)
                try {
                    await axios.delete(`/api/comment/${id}`, {
                        withCredentials: true,
                    })
                    // Optionally, you can add a callback here to remove the comment from the UI after deletion
                    setComment(prev => ({ ...prev, deleted: true }))
                } catch (err) {
                    console.error(err)

                }finally {
                    setDeleteLoading(false)
                }
            }
        })
    }

    const handleLike = () => {
        const nextLiked = !liked
        setLiked(nextLiked)
        setLikeCount(prev => prev + (nextLiked ? 1 : -1))
        handleCommentreaction(comment.id)
    }
    const renderContent = (text) =>
        text?.split(/(@\w+)/g).map((part, i) =>
            part.startsWith("@") ? (
                <span
                    key={i}
                    onClick={() => router.push(`/user/${part}`)}
                    className="text-purple-400 cursor-pointer font-medium"
                >
                    {part}
                </span>
            ) : (
                part
            )
        )
    return (
        <div key={comment?.id} className={` relative w-full space-y-1  ${ deleteLoading ? "bg-zinc-600 rounded-lg animate-pulse " : ""} ${comment?.deleted ? "hidden transition delay-90" : ""} ${glow ? "ring-2 p-2 ring-purple-500/50 rounded-lg" : ""}`}>
            {/* if deleteloading is true show pulse comment */}
           
            <div className='flex justify-between gap-2'>

                <div className="flex gap-2">
                    {/* Avatar */}
                    <button onClick={() => router.push(`/user/@${comment?.user?.username}`)} className="flex-shrink-0 cursor-pointer">
                        <ReputationBadge
                            score={comment?.reputation || 100}
                            size="sm"
                            imagesrc={comment?.user?.image}
                        />
                    </button>
                    <div className="flex flex-col justify-center">
                        {!reply && (
                            <div className="flex items-center gap-2">
                                <button disabled={comment?.userHide} className="text-sm  text-zinc-300 hover:text-purple-400 transition cursor-pointer">
                                    {`@${comment?.user?.username}` || "unknown"}
                                </button>
                            </div>
                        )}


                        {/* Meta */}
                        <span className=" cursor-context-menu text-xs font-light  text-zinc-500 sm:mt-0.5">
                           {formatPostTime(comment?.createdAt)}
                        </span>
                    </div>
                </div>
                {/* More Button */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="text-zinc-500 cursor-pointer hover:text-white  transition-colors"
                    >
                        <MoreVertical className="w-4 h-4" />
                    </button>

                    {menuOpen && (
                        <div className="absolute right-0 mt-2 w-44 rounded-xl bg-zinc-900 backdrop-blur-xl border border-white/10 shadow-xl p-1 z-50 animate-in fade-in zoom-in-95 duration-100">

                            {/* OWNER MENU */}
                            {isOwner && (
                                <>
                                    {/* <button onClick={() => setOpenEdit(true)} className="menu-item">Edit Post</button> */}
                                    <button
                                        onClick={() => handleDelete(comment.id)}

                                        className="menu-item "
                                        style={{ color: "red" }}
                                    >
                                        Delete Comment
                                    </button>
                                    {/* <button className="menu-item">Copy Link</button> */}
                                </>
                            )}

                            {/* OTHER USER */}
                            {!isOwner && isLoggedIn && (
                                <>
                                    <button onClick={() => router.push(`/user/@${comment?.user?.username}`)} className="menu-item">View Profile</button>
                                    <button className="menu-item text-red-400">Report</button>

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

            <div className=" flex justify-between p-2 w-full rounded text-sm text-zinc-200">
                <div className="">
                    <div className="text-sm text-zinc-200 whitespace-pre-wrap break-word">
                        {renderContent(comment?.content)}
                    </div>
                </div>
                <button 
                onClick={() => isLoggedIn ? handleLike() : openLogin()}
                disabled={loadingReaction}
                className=" flex  items-center gap-2 ml-2  text-zinc-400 hover:text-zinc-200 active:scale-150 active:text-purple-600 transition">
                    {/* if loading */}
                    {loadingReaction ? (
                        <div className="w-5 h-5 border-t-2 border-r-2 border-purple-500 rounded-full animate-spin"></div>
                    ) : (
                        <Heart className="w-5 h-5" fill={liked ? "currentColor" : "none"} />
                    )}
                    <span className="text-xs text-zinc-400">{likeCount}</span>
                </button>
            </div>

            <button
                onClick={() => mentionReply ? mentionReply(comment.user?.username) : handleReply(comment.user?.username)}
                className="text-sm text-purple-400 active:scale-95 transition duration-75"
            >
                {reply ? "Reply" : comment?._count?.replies > 0 ? !glow ? `View ${comment._count.replies} repl${comment._count.replies > 1 ? "ies" : "y"}` : `${comment._count.replies} repl${comment._count.replies > 1 ? "ies" : "y"}` : "Reply"}
            </button>
          
            


        </div >
    )
}

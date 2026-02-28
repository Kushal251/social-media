"use client"

import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { useSession } from "next-auth/react"
import { formatPostTime } from "@/src/utils/formatPostTime"
import { ReputationBadge } from "@/components/ReputationBadge"
import { useRouter } from "next/navigation"
import { ArrowBigLeft, Heart } from "lucide-react"
import { useModal } from "@/context/ModalContext"
import CommentCard from "./commentCard"
export default function CommentItem({ comment, }) {
    const [isThreadView, setIsThreadView] = useState(false)
    const [replyContent, setReplyContent] = useState("")
    const { data: session } = useSession()
    const textareaRef = useRef(null)
    const [replies, setReplies] = useState([])
    const [loadingReplies, setLoadingReplies] = useState(false)

    const openThread = async () => {
        setIsThreadView(true)
        setLoadingReplies(true)

        const { data } = await axios.get(
            `/api/comment/${comment.id}/replies`
        )

        setReplies(data)
        setLoadingReplies(false)
    }


    const router = useRouter()
    const { openLogin } = useModal()


   


    
    const handleCommentreaction = async (id) => {
        if (!session) return openLogin()
        try {
            await axios.post(`/api/comment/${id}/react`)
            //   find id in comment and add fieled like as a true or false if already liked or not and update the state

        } catch (error) {
            console.error("Error reacting to comment:", error)

        }
    }
    useEffect(() => {
        const handlePopState = () => {
            setIsThreadView(false)
        }

        window.addEventListener("popstate", handlePopState)

        return () => {
            window.removeEventListener("popstate", handlePopState)
        }
    }, [])

    return (
        <div className="border-l-2 rounded-2xl border-white/10 pl-4 space-y-2">
            {isThreadView && (
                <button
                    onClick={() => {
                        router.push(`/post/${comment.postId}`)
                        setIsThreadView(false)
                    }}
                    className=" flex gap-1 text-sm items-center px-2 pt-3 text-purple-400 mb-4 active:scale-95 transition"
                >
                    <ArrowBigLeft className="w-4 h-4" /> Back
                </button>
            )}
            {/* Main Comment */}
            <CommentCard comment={comment}
                handleReply={() => {
                   router.push(`/post/${comment.postId}?thread=${comment.id}`)
                   
                }} Content={comment.content} handleCommentreaction={handleCommentreaction} />
            {/* Expanded Replies */}
            {/* {isThreadView && (

                <div className=" relative  mb-2  space-y-3 border-l-2 rounded-bl-2xl border-white/10 ">
                    <div>
                        <div className="p-3 mb-2 w-full z-10">

                            <textarea
                                value={replyContent}
                                ref={textareaRef}
                                onChange={(e) => setReplyContent(e.target.value)}
                                maxLength={60}
                                rows={replyContent.split("\n").length || 1}
                                placeholder="Write a reply..."
                                className="w-full bg-zinc-800 rounded p-2 text-sm text-zinc-200"
                            />


                            {replyContent.trim() && <button
                                onClick={handleReply}
                                className="mt-2 px-3 py-1 text-xs bg-purple-600 rounded"
                            >
                                Post Reply
                            </button>}
                        </div>
                        {isThreadView && (
                            <div className="sm:ml-4  w-full pl-2 sm:pl-4 pr-5 space-y-4 flex flex-col items-center  overflow-y-auto overflow-x-hidden">
                                {replies.map(reply => {

                                    return (
                                        <CommentCard key={reply.id} comment={reply} handleReply={handleMentionReply} handleCommentreaction={handleCommentreaction} reply />
                                    )
                                })}

                            </div>
                        )}



                    </div>

                </div>
            )} */}

        </div >
    )
}
"use client"

import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { ArrowBigLeft } from "lucide-react"
import { useModal } from "@/context/ModalContext"
import CommentCard from "./commentCard"

export default function ThreadView({ parentComment,replies:initialReplies }) {
  const { data: session } = useSession()
  const router = useRouter()
  const { openLogin } = useModal()

  const [replies, setReplies] = useState(initialReplies || [])
  const [loading, setLoading] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const textareaRef = useRef(null)

  

  const handleReply = async () => {
    if (!session) return openLogin()
    if (!replyContent.trim()) return

    const { data } = await axios.post("/api/comment/create", {
      postId: parentComment.postId,
      parentId: parentComment?.id,
      content: replyContent,
    })

    setReplies(prev => [data, ...prev])
    setReplyContent("")
  }

  const handleReaction = async (id) => {
    if (!session) return openLogin()
    await axios.post(`/api/comment/${id}/react`)
  }
   const handleMentionReply = (username) => {
        setReplyContent(prev => `@${username} `)

        setTimeout(() => {
            textareaRef.current?.focus()
        }, 0)
    }

  return (
    <div className="max-w-3xl  mx-auto space-y-6">

      {/* Back Button */}
      <button
        onClick={() => router.push(`/post/${parentComment.postId}`)}
        className="flex items-center gap-2 text-purple-400 text-sm active:scale-95 transition duration-75"
      >
        <ArrowBigLeft className="w-4 h-4" />
        Back
      </button>

      {/* Parent Comment */}
      <CommentCard
        comment={parentComment}
        handleCommentreaction={handleReaction}
        handleReply={handleReply}
        glow
      />

      {/* Reply Input */}
      <div className="bg-zinc-900 border border-white/10 rounded-xl p-4">
        <textarea
          ref={textareaRef}
          value={replyContent}
          onChange={(e) => setReplyContent(e.target.value)}
          maxLength={60}
          placeholder="Write a reply..."
          className="w-full bg-transparent resize-none outline-none text-zinc-200"
        />
        {replyContent.trim() && (
          <button
            onClick={handleReply}
            className="mt-2 px-4 py-1.5 bg-purple-600 rounded text-sm"
          >
            Reply
          </button>
        )}
      </div>

      {/* Replies */}
      {loading ? (
        <p className="text-zinc-500 text-sm">Loading replies...</p>
      ) : (
        <div className="space-y-4 border-l rounded-b-3xl border-white/10 pl-4">
          {replies.map(reply => (
            <CommentCard
              key={reply.id}
              comment={reply}
              handleCommentreaction={handleReaction}
               handleReply={handleReply}
               mentionReply={handleMentionReply}
              reply
            />
          ))}
        </div>
      )}
    </div>
  )
}
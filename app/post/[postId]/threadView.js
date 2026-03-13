"use client"

import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { ArrowBigLeft } from "lucide-react"
import { useModal } from "@/context/ModalContext"
import CommentCard from "./commentCard"
import CommentSkeleton from "@/components/skeletons/CommentSkeleton"

export default function ThreadView({ threadId, postId }) {
  const { data: session } = useSession()
  const router = useRouter()
  const { openLogin } = useModal()
  const [parentComment, setParentComment] = useState(null)
  const [replies, setReplies] = useState([])
  const [loading, setLoading] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const textareaRef = useRef(null)
  const [loadingThread, setLoadingThread] = useState(false);
  const [loadingReaction, setLoadingReaction] = useState(false);

  // 🔥 Lazy load thread data when threadId changes
  useEffect(() => {
    if (!threadId) return
    const fetchThread = async () => {
      try {
        setLoadingThread(true)
        const { data } = await axios.get(`/api/comment/thread/${threadId}`)
        setReplies(data.replies)
        setParentComment(data.parentComment)
      } catch (error) {
        console.error("Error fetching thread:", error)
      } finally {
        setLoadingThread(false)
      }
    }
    fetchThread()
  }, [threadId])

  const handleReply = async () => {
    if (!session) return openLogin()
    if (!replyContent.trim()) return
    setLoading(true)
    try {
      const { data } = await axios.post("/api/comment/create", {
        postId: postId,
        parentId: threadId,
        content: replyContent,
      })

      setReplies(prev => [data, ...prev])
      setReplyContent("")

    } catch (error) {
      console.error("Error creating reply:", error)

    } finally {
      textareaRef.current?.focus()
      setLoading(false)
    }


  }

  const handleReaction = async (id) => {
    if (!session) return openLogin()
    setLoadingReaction(true)
    try {
      await axios.post(`/api/comment/${id}/react`)

    } catch (error) {
      console.error("Error reacting to comment:", error)
    } finally {
      setLoadingReaction(false)
    }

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
        onClick={() => router.push(`/post/${postId}`)}
        className="flex items-center gap-2 text-purple-400 text-sm active:scale-95 transition duration-75"
      >
        <ArrowBigLeft className="w-4 h-4" />
        Back
      </button>

      {/* Parent Comment */}
      {loadingThread || !parentComment ? (
        <CommentSkeleton />
      ) : (
        <CommentCard
          comment={parentComment}
          handleCommentreaction={handleReaction}
          handleReply={handleReply}
          loadingReaction={loadingReaction}
          glow
        />
      )}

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
            disabled={loading}
            className="mt-2 px-4 py-1.5 bg-purple-600 rounded text-sm"
          >
            {loading ? "Replying..." : "Reply"}
          </button>
        )}
      </div>

      {/* Replies */}

      <div className="space-y-4 border-l rounded-b-3xl border-white/10 pl-4">
        {loadingThread
          ? Array.from({ length: 2 }).map((_, i) => (
            <CommentSkeleton key={i} reply />
          ))
          : replies.map(reply => (
            <CommentCard
              key={reply.id}
              comment={reply}
              handleCommentreaction={handleReaction}
              handleReply={handleReply}
              mentionReply={handleMentionReply}
              loadingReaction={loadingReaction}
              reply
            />
          ))}
      </div>

    </div>
  )
}
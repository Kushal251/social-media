"use client"
import { useState } from "react"
import axios from "axios"
import CommentItem from "./CommentItem"
import { useSession } from "next-auth/react"
import { useModal } from "@/context/ModalContext"

export default function CommentSection({ postId, initialComments }) {
  const [comments, setComments] = useState(initialComments)
  const [content, setContent] = useState("")
  const { data: session } = useSession()
  const { openLogin } = useModal()
  const handleSubmit = async () => {
    if (!session) return openLogin()


    if (!content.trim()) return

    const res = await axios.post("/api/comment/create", {
      postId,
      content,
    })

    setComments(prev => [res.data, ...prev])
    setContent("")
  }
  


  return (
    <div className="space-y-6">

      {/* Comment Input */}
      <div className="bg-zinc-900 border border-white/10 rounded-xl p-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={150}
          placeholder="Write something..."
          className="w-full bg-transparent resize-none outline-none text-zinc-200"
        />
        <button
          onClick={handleSubmit}
          className=" px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm"
        >
          Comment
        </button>
      </div>

      {/* Comment List */}


      <div className="space-y-6">

        {/* If a thread is open */}

        {
          comments.map(comment => (
            <CommentItem
              key={comment.id}
              comment={comment}
              setComments={setComments}
              postId={postId}
            />
          ))
        }
      </div>

    </div>

  )
}
"use client"

import { motion, AnimatePresence } from "motion/react"
import { useEffect, useState } from "react"
import axios from "axios"
import { formatPostTime } from "@/src/utils/formatPostTime"
import { OctagonAlert } from "lucide-react"

export default function PostLimitModal({ onClose }) {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get("/api/post/reached")
                setPosts(res.data.posts)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])
    const deletePost = async (postId) => {
        try {
            await axios.delete(`/api/post/${postId}/delete`)
            setPosts(prev => prev.filter(p => p.id !== postId))
        } catch (error) {
            console.error("Delete error", error)
            alert("Failed to delete post")
        }
    }

    //    score normalized to 0-100 range, with time decay
    const calculateScore = (score) => {

        return score * 10
    }

    return (
        
            <div
                
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
            >
                <div
                    
                    className="bg-zinc-900 border border-purple-500/20 rounded-2xl w-full max-w-2xl   overflow-hidden p-3 shadow-2xl"
                >
                    <h2 className="text-xl font-semibold text-white mb-2">
                          <OctagonAlert className="inline mr-2  text-red-600" /> Post Limit Reached
                    </h2>

                    <p className="text-sm text-zinc-400 mb-6">
                        You have reached the 50 post limit.
                        Delete low-performing posts to create new ones.
                    </p>
                    <div className="mb-6">
                        <div className="flex justify-between text-xs text-zinc-400 mb-1">
                            <span>{posts.length} / {50} Posts Used</span>
                            <span>{Math.round((posts.length / 50) * 100)}%</span>
                        </div>

                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(posts.length / 50) * 100}%` }}
                                transition={{ duration: 0.6 }}
                                className={`h-full rounded-full ${posts.length >= 45
                                    ? "bg-red-500"
                                    : "bg-gradient-to-r from-purple-500 to-fuchsia-500"
                                    }`}
                            />
                        </div>
                    </div>
                    <div className=" overflow-y-auto max-h-[60vh]">
                        {loading && (
                            <p className="text-zinc-500 text-sm">Analyzing posts...</p>
                        )}

                        {!loading && posts.map((post, index) => (
                            <div
                                key={post.id}
                                className={`py-3 px-5 rounded-xl mb-3 border ${index < 3
                                    ? "border-red-500/40 bg-red-500/5"
                                    : "border-white/10 bg-white/5"
                                    }`}
                            >
                                <p className="text-sm text-zinc-200 line-clamp-2 mb-2">
                                    {post.content}
                                </p>

                                <div className="flex justify-between items-center text-xs text-zinc-400">
                                    <div>
                                        Score: {calculateScore(post.finalScore).toFixed(1)} •{" "}
                                        {formatPostTime(post.createdAt)}
                                    </div>

                                    <button
                                        onClick={() => deletePost(post.id)}
                                        className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>


                    <button
                        onClick={onClose}
                        className="mt-4 text-sm text-purple-400 hover:text-purple-300"
                    >
                        Close
                    </button>
                </div>
            </div>
       
    )
}
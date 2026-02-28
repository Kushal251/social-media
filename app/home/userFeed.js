"use client"
import axios from 'axios'
import React, { useEffect } from 'react'
import { PostCard } from './postCard'
import { PostSkeleton } from '@/components/skeletons/PostSkeleton'
import { EmptyFeedCard } from '@/components/profile/EmptyFeedCard'
export default function UserFeed() {
    const [posts, setPosts] = React.useState([])
    const [loading, setLoading] = React.useState(false)
    const fetchFollowingsPosts = async () => {
        setLoading(true)
        try {
            const res = await axios.get("/api/post/followings", {
                withCredentials: true
            })
            setPosts(res.data.posts)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchFollowingsPosts()
    }, []);
    console.log("followigs", posts);
    const handleReaction = async (postId, type) => {

        setPosts(prev =>
            prev.map(post => {
                if (post.id !== postId) return post

                let likes = post.likes
                let dislikes = post.dislikes
                let userReaction = post.userReaction

                // CASE 1: No previous reaction
                if (!userReaction) {
                    if (type === "LIKE") likes += 1
                    if (type === "DISLIKE") dislikes += 1
                    userReaction = type
                }

                // CASE 2: Same reaction → remove
                else if (userReaction === type) {
                    if (type === "LIKE") likes -= 1
                    if (type === "DISLIKE") dislikes -= 1
                    userReaction = null
                }

                // CASE 3: Switch
                else {
                    if (type === "LIKE") {
                        likes += 1
                        dislikes -= 1
                    } else {
                        dislikes += 1
                        likes -= 1
                    }
                    userReaction = type
                }

                return {
                    ...post,
                    likes,
                    dislikes,
                    userReaction
                }
            })
        )

        try {
            await axios.post(`/api/post/${postId}/reaction`, {
                type
            })
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="space-y-4  max-w-[640px] mx-auto ">
            {(posts.length === 0 && !loading) ? <EmptyFeedCard /> :(
                posts.map((post,) => {
                    return (
                        <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} isFollowing={true} />
                    )
                })
            ) }

            {loading && (
                <>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                </>
            )}
            <hr className="my-8 border-white/5" />

        </div>
    )
}

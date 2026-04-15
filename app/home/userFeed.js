"use client"
import axios from 'axios'
import React, { use, useEffect } from 'react'
import { PostCard } from './postCard'
import { PostSkeleton } from '@/components/skeletons/PostSkeleton'
import { EmptyFeedCard } from '@/components/profile/EmptyFeedCard'
import { useModal } from '@/context/ModalContext'
import { set } from 'date-fns'
import useSWR from 'swr'
export default function UserFeed() {
    const [posts, setPosts] = React.useState([])
    const { openCreate } = useModal();
    // const fetcher = (url) => axios.get(url, { withCredentials: true }).then(res => res.data);
    // const { data: followingsPosts, isLoading: loading } = useSWR(
    //     "/api/post/followings",
    //     fetcher,
    //     {
    //         dedupingInterval: 30000
    //     }
    // );
    // useEffect(() => {
    //     if (followingsPosts) {
    //         setPosts(followingsPosts.posts)
          
    //     }

    // }, [followingsPosts])

    // if page is rander scroll to top
   
    


   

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
        <div className=" space-y-4 flex flex-col  max-w-[640px] mx-auto ">
            <div className=" max-w-4xl  flex   mb-6 mt-1 mr-2">
                <div className="flex ml-auto gap-2  ">
                    <button onClick={() => openCreate("create")} className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium active:scale-95 transition-transform delays-79">
                        Create Post
                    </button>
                </div>
            </div>

            {posts.map((post,) => {
                return (
                    <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} isFollowing={true} />
                )
            })}


            {loading && (
                <>
                    <PostSkeleton />
                </>
            )}
            {!loading && posts.length > 0 && <hr className="my-4 border-white/5" />}

        </div>
    )
}

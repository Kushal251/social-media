"use client"
import { motion } from 'motion/react';
import { GlassCard } from '../../components/landingPage/GlassCard';
import { useEffect, useRef, useState } from 'react';
import { PostCard } from './postCard';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { SuggestedProfilesSection } from '../../components/recommendation/SuggestedProfilesSection';
import { PostSkeleton } from '@/components/skeletons/PostSkeleton';
// --- Page Component ---

export default function SuggestedSection({ activeUsers }) {
  const [posts, setPosts] = useState([])

  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef(null)
  const [followingsIds, setFollowingIds] = useState([])
  const { data: session } = useSession()



  const fetchPosts = async () => {
    if (loading && !hasMore) return

    setLoading(true)

    try {
      const { data } = await axios.get(
        `/api/post/feed?page=${page}`,
        {
          withCredentials: true,
        }
      )

      if (data.posts.length < 50) {
        setHasMore(false)
      }


      setPosts(prev => {
        const newPosts = data.posts.filter(
          newPost => !prev.some(p => p.id === newPost.id)
        )
        return [...prev, ...newPosts]
      })

      setPage(prev => prev + 1)
      setFollowingIds(data.viewerFollowingIds || [])

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])
  // Infinite scroll
  useEffect(() => {
    const element = loaderRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !loading) {
          fetchPosts()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(element)


  }, [hasMore, loading])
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

    <>
      <SuggestedProfilesSection users={activeUsers} />

      {/* Posts List */}
      <div className="space-y-4  max-w-[640px] mx-auto ">
        
        {posts.length === 0 && !loading && (
          <>
           <PostSkeleton/>
            <PostSkeleton/>
            <PostSkeleton/>

          </>
          
        )}
        {posts.map((post) => {

          const isFollowing = followingsIds.includes(post?.user?.id);
          return (
            <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} isFollowing={isFollowing} />
          )
        })}
        {loading && (
        //  loading animated rotating dots
          <div className="flex items-center justify-center py-4">
            <div className="w-8 h-8 border-4 border-purple-600 border-dashed rounded-full animate-spin"></div>
          </div>
        )}
        <div ref={loaderRef} className="h-10" />
        
      </div>
    </>

  );
};

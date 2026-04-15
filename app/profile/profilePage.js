"use client"
import { motion } from 'motion/react';
import { GlassCard } from '@/components/landingPage/GlassCard';
import { useState, useEffect, useRef } from 'react';
import axios from "axios"
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation"
import { PostCard } from '../home/postCard';
import { useModal } from '@/context/ModalContext';
import { PostSkeleton } from '@/components/skeletons/PostSkeleton';
import { ProfileHeaderSkeleton } from '@/components/skeletons/ProfileHeaderSkeleton';
import { EmptyFeedCard } from '@/components/profile/EmptyFeedCard';
import BearBadge from '@/components/bedges/BearBadge';
import { ReputationBadge } from '@/components/ReputationBadge';
import useSWR from "swr"

// --- Sub-components ---

const StatItem = ({ label, onClick, value, colorClass = "text-zinc-100" }) => (
  <button onClick={onClick} className="flex flex-col md:flex-row md:items-center justify-center gap-1 md:gap-3 cursor-pointer">
    <span className={`text-xl self-center font-bold ${colorClass}`}>{value}</span>
    <div className="flex items-center gap-2 text-zinc-500">
      <span className=" text-[9px] min-[400px]:text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </div>
  </button>
);



// --- Main Page ---

export default function ProfilePage({ totalLikes }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('Posts');

  const [postLoading, setPostLoading] = useState(false)
  const [posts, setPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0)
  const { data: session } = useSession();
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef(null)
  const [anonymousPosts, setAnonymousPosts] = useState([])
  const [anonymousHasMore, setAnonymousHasMore] = useState(true)
  const anonymousLoaderRef = useRef(null);
  const [page, setPage] = useState(0)
  const [anonymousLoading, setAnonymousLoading] = useState(false);
  const [anonymousPage, setAnonymousPage] = useState(0)
  const isLoggedIn = Boolean(session?.user?.username)
  const { openLogin } = useModal();
  const [reposts, setRePosts] = useState([])

  const fetcher = (url) => axios.get(url).then(res => res.data)
  // Fetch user posts with pagination

  const fetchUserPosts = async () => {

    if (postLoading || !hasMore) return

    setPostLoading(true)

    try {
      const { data } = await axios.get(
        `/api/user/me/posts?page=${page}`
      )

      if (data.posts.length < 10) {
        setHasMore(false)
      }

      setPosts(prev => {
        const newPosts = data.posts.filter(
          newPost => !prev.some(p => p.id === newPost.id)
        )
        return [...prev, ...newPosts]
      })
      setTotalPosts(data.totalPosts)
      setPage(prev => prev + 1)

    } catch (error) {
      console.error(error)
    } finally {
      setPostLoading(false)
    }
  }

  // Infinite scroll for anonymous posts
  const fetchAnonymousPosts = async () => {
    if (!session) return
    if (anonymousLoading || !anonymousHasMore) return

    setAnonymousLoading(true)



    try {
      const { data } = await axios.get(
        `/api/user/me/posts?anonymous=true&page=${anonymousPage}`
      )

      if (data.posts.length < 10) {
        setAnonymousHasMore(false)
      }
      setAnonymousPosts(prev => {
        const newPosts = data.posts.filter(
          newPost => !prev.some(p => p.id === newPost.id)
        )
        return [...prev, ...newPosts]
      })

      setAnonymousPage(prev => prev + 1)
    } catch (err) {
      console.error(err)
    } finally {
      setAnonymousLoading(false)
    }
  }



  // Fetch user data on mount
  const { data: user, isLoading: userLoading } = useSWR(
    session ? "/api/user/me" : null,
    fetcher,
    {
      dedupingInterval: 30000
    }
  )
  const { data, mutate } = useSWR("/api/user/me/posts?page=0", fetcher, {
    dedupingInterval: 60000
  })
  const { data: repostData , isLoading: repostLoading } = useSWR(
    activeTab === "Reposts" ? `/api/user/${session?.user?.username}/reposts?page=0` : null,
    fetcher,
    {
      dedupingInterval: 60000
    }
    
  )
  useEffect(() => {
    if (activeTab === "Posts" && data) {
      setPosts(data.posts)
      setTotalPosts(data.totalPosts)
    }

    if (activeTab === "Reposts" && repostData) {
      setRePosts(repostData.posts);
       // optional
    }
  }, [activeTab, data, repostData])


  // Infinite scroll for regular posts
  useEffect(() => {
    const element = loaderRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !postLoading) {
          fetchUserPosts()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(element)


  }, [activeTab, hasMore, postLoading])  // ← EMPTY DEPENDENCY
  // Infinite scroll for anonymous posts
  useEffect(() => {
    if (activeTab !== "Anonymous") return
    const element = anonymousLoaderRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && anonymousHasMore && !anonymousLoading) {
          fetchAnonymousPosts()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [activeTab, anonymousHasMore, anonymousLoading])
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
      mutate()
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    if (activeTab === "Anonymous" && anonymousPosts.length === 0) {
      fetchAnonymousPosts()
    }
  }, [activeTab])
  const optimizedImage = user?.image?.replace(
    "/upload/",
    "/upload/w_300,h_300,c_fill,f_auto,q_auto/"
  )


  const tabs = ['Posts', 'Anonymous', "Reposts"];

  if (!session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0B12] text-zinc-100 font-inter">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please log in to view your profile</h1>
          <button
            onClick={() => openLogin()}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Log In
          </button>
        </div>
      </div>
    );

  }

  return (
    <div className="min-h-screen bg-[#0B0B12] text-zinc-100 font-inter pb-6">


      <div className="max-w-[1440px] mx-auto  flex justify-center">
        {/* Main Content Column */}
        <div className="w-full max-w-[900px] md:px-4">
          {/* Profile Header Card */}
          {userLoading ? (
            <ProfileHeaderSkeleton />
          ) : (
            <GlassCard className="relative mb-6 border-white/5 max-md:rounded-none " hoverEffect={false}>
              {/* Banner */}


              <div className="sm:px-4 sm:pb-8  flex flex-col px-2 py-2   gap-4 items-start sm:mt-5">
                <div className='w-full  flex flex-col  gap-4 md:gap-6 self-start'>
                  <div className='flex gap-4  w-full '>
                    <ReputationBadge score={92} imagesrc={optimizedImage || null} size="xxl" className={' mt-4 sm:mt-2 ml-2'} />
                    <div className="flex flex-1 self-end md:self-center flex-col max-sm:px-2 gap-2">
                      <div className='w-full sm:mx-auto  max-w-120 mx-0   flex justify-between gap-4 sm:gap-8   '>
                        <h1 className=" text-[16px]   sm:text-xl font-semibold sm:font-bold text-white flex items-center gap-0">
                          {user?.name}<BearBadge />
                          {/* <ShieldCheck className="w-5 h-5 text-purple-500" /> */}
                        </h1>
                      </div>
                      <div className=" w-full sm:mx-auto  max-w-120 mx-0   flex justify-between gap-4 sm:gap-8 ">
                        <StatItem label="likes" value={totalLikes || 0} colorClass="text-purple-400" />
                        {/* <StatItem onClick={() => router.push(`/user/@${user?.username}/connections`)} label={user?.followers > 1 ? "Followers" : "Follower"} value={user?.followers || 0} colorClass="text-green-400" />
                       
                        <StatItem onClick={() => router.push(`/user/@${user?.username}/connections`)} label="Following" value={user?.following || 0} colorClass="text-blue-400" /> */}
                      </div>
                    </div>

                  </div>


                </div>


                <div className="max-w-2xl space-y-1">
                  <p className="text-zinc-200 text-sm sm:text-base font-medium whitespace-pre-line leading-relaxed">
                    {user?.bio}
                  </p>
                  {/* 
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <Calendar className="w-3 h-3" />
                  <span>Joined March 2024</span>
                </div> */}
                </div>

                <div className="w-full flex-1 flex flex-col gap-6">

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className=" w-full flex items-center self-start gap-3 ">
                      <button
                        onClick={() => router.push("/profile/edit")}
                        className={`px-6 w-full py-2 rounded-md sm:rounded-full text-sm  font-bold transition-all 
                        bg-gray-300 text-zinc-900 border border-white/5 active:scale-95
                      `}
                      >

                        Edit Profile
                      </button>
                    </div>

                  </div>

                </div>
              </div>

            </GlassCard>
          )}




          {/* Tabs */}
          <div className="flex items-center overflow-x-auto  gap-4 sm:gap-8 mb-6 border-b border-white/5 px-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold transition-all relative ${activeTab === tab ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 shadow-[0_0_10px_rgba(124,58,237,0.8)]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Feed Content */}
          <div className="space-y-4">
            {activeTab === 'Posts' && (
              <div className="space-y-4 flex flex-col w-full   mx-auto ">
                <div className="flex items-center justify-end gap-2 text-zinc-500">
                  <span className="text-sm text-zinc-500 font-medium">
                    Total {totalPosts} {totalPosts === 1 ? "Post" : "Posts"}
                  </span>
                </div>

                {posts.length === 0 && !postLoading ? (
                  <EmptyFeedCard />

                ) : (
                  posts.map((post) => {


                    return (
                      <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} />
                    )
                  })
                )}

                <div ref={loaderRef} className="h-10" />
                {postLoading && (
                  <>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />

                  </>
                )}

              </div>
            )}
            {activeTab === "Anonymous" && (
              <div className="space-y-4">
                {anonymousPosts.length === 0 && !anonymousLoading ? (
                  <EmptyFeedCard />
                ) : (anonymousPosts.map(post => (
                  <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setAnonymousPosts} />
                )))}



                <div ref={anonymousLoaderRef} className="h-10" />

                {anonymousLoading && (
                  <p className="text-center text-zinc-500">Loading...</p>
                )}
              </div>
            )}
            {activeTab === "Reposts" && (
              <div className="space-y-4 flex flex-col w-full    mx-auto ">

                {reposts.length === 0 && !repostLoading && (
                  <div className="w-full flex flex-col gap-2 justify-center rounded-lg sm:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 text-center">
                    <h2 className="text-xl flex items-center justify-center gap-1 font-semibold text-white ">
                      No posts yet...
                    </h2>
                    <p className="text-[12px] sm:text-sm text-zinc-400 mb-4">
                      "This user hasn't posted anything yet."
                    </p>
                  </div>


                )}
                {reposts.map((post) => {


                  return (
                    <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} isFollowing={true} />
                  )
                })}
                <div ref={loaderRef} className="h-10" />
                {repostLoading && (
                  <>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                  </>
                )}

              </div>

            )}
          </div>
        </div>

        {/* Right Sidebar */}

      </div >
    </div >
  );
};
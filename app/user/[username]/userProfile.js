"use client"
import { motion } from 'motion/react';
import {
  Star,
  Flag, User as UserIcon,
  ArrowLeft
} from 'lucide-react';
import { GlassCard } from '@/components/landingPage/GlassCard';

import { use, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { PostCard } from '@/app/home/postCard';
import { ReputationRing } from '@/app/profile/profleImage';
import { useSession } from 'next-auth/react';
import { FollowButton } from '../followBtn';
import { ProfileHeaderSkeleton } from '@/components/skeletons/ProfileHeaderSkeleton';
import { PostSkeleton } from '@/components/skeletons/PostSkeleton';
import { useModal } from '@/context/ModalContext';
import BearBadge from '@/components/bedges/BearBadge';
import { ReputationBadge } from '@/components/ReputationBadge';
import useSWR from 'swr';

// --- Sub-components ---

const StatItem = ({ label, onClick, value, colorClass = "text-zinc-100" }) => (
  <button onClick={onClick} className="flex flex-col md:flex-row md:items-center justify-center gap-1 md:gap-3 cursor-pointer">
    <span className={`text-xl self-center font-bold ${colorClass}`}>{value}</span>
    <div className="flex items-center gap-2 text-zinc-500">
      <span className=" text-[8px] min-[400px]:text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </div>
  </button>
);



// --- Main Page -
export default function UserProfile({ totalLikes }) {
  const [activeTab, setActiveTab] = useState('Posts');
  // const [isFollowing, setIsFollowing] = useState(false);
  const [posts, setPosts] = useState([]);
  const { data: session } = useSession()
  const [totalPosts, setTotalPosts] = useState(0);
  const totalanonymousPosts = useRef(0);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1)
  const [postLoading, setPostLoading] = useState(false)
  const [reposts, setReposts] = useState([])

  

  const { openLogin } = useModal()
  const loaderRef = useRef(null)
  const tabs = ['Posts', 'Reposts'];
  const params = useParams()
  const router = useRouter()
  const rawParam = Array.isArray(params.username)
    ? params.username[0]
    : params.username

  const decodedUsername = decodeURIComponent(rawParam)

  const username = decodedUsername.startsWith("@")
    ? decodedUsername.slice(1)
    : decodedUsername
  useEffect(() => {
    if (session?.user?.username === username) {
      router.push("/profile")
    }
  }, [session, username])


  // Fetch user data on mount
  const fetcher = (url) => axios.get(url).then(res => res.data)
  const { data: user, isLoading: userLoading } = useSWR(
    `/api/user/${username}`,
    fetcher,
    {
      dedupingInterval: 60000
    }
  )
  const { data: initialPosts, mutate } = useSWR(
    `/api/user/${username}/posts?page=0`,
    fetcher,
    {

      dedupingInterval: 60000
    }
  )
  const { data: repostData ,isLoading: repostLoading } = useSWR(
    `/api/user/${username}/reposts?page=0`,
    fetcher,
    {
      dedupingInterval: 60000
    }
  )
  useEffect(() => {
    if (activeTab === "Posts" && initialPosts) {
      setPosts(initialPosts.posts)
      setTotalPosts(initialPosts.totalPosts)
      totalanonymousPosts.current = initialPosts.totalanonymousPosts
    }
    if (activeTab === "Reposts" && repostData) {
      setReposts(repostData.posts)
    }
  }, [activeTab, initialPosts, repostData]);


  // const [followCount, setFollowCount] = useState({
  //   followers: user?.followers || 0,
  //   following: user?.following || 0
  // })
  //  user reposts


  // Fetch user posts with pagination

  const fetchUserPosts = async () => {
    if (postLoading || !hasMore) return

    setPostLoading(true)

    try {
      const { data } = await axios.get(
        `/api/user/${username}/posts?page=${page}`

      )



      if (data.posts.length < 10) {

        setHasMore(false)
      }
      setTotalPosts(data.totalPosts)
      totalanonymousPosts.current = data.totalanonymousPosts



      setPosts(prev => {
        const newPosts = data.posts.filter(
          newPost => !prev.some(p => p.id === newPost.id)
        )
        return [...prev, ...newPosts]
      })

      setPage(prev => prev + 1)

    } catch (error) {
      console.error(error)
    } finally {
      setPostLoading(false)
    }
  }
  // follow/unfollow handlers
  // useEffect(() => {
  //   if (user) {
  //     setFollowCount({
  //       followers: user.followers ?? 0,
  //       following: user.following ?? 0,
  //     });
  //   }
  // }, [user]);



  useEffect(() => {
    if (!loaderRef.current) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !postLoading) {
          fetchUserPosts()
        }
      },
      {
        rootMargin: "300px"
      }
    )


    observer.observe(loaderRef.current)

    return () => observer.disconnect()
  }, [activeTab, hasMore, postLoading])
  const handleReaction = async (postId, type) => {
    if (!session) {
      openLogin()
      return
    }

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




  return (
    <div className="min-h-screen bg-[#0B0B12] text-zinc-100 font-inter pb-6">


      <div className="max-w-[1440px] mx-auto  flex justify-center">
        {/* Main Content Column */}
        <div className="w-full max-w-[900px] md:px-4">
          {/* Profile Header Card */}
          {userLoading ? (
            <ProfileHeaderSkeleton />
          ) : (
            <GlassCard className="relative mb-6 border-white/5 max-md:rounded-none" hoverEffect={false}>
              {/* Banner */}


              <div className="sm:px-4 sm:pb-8  flex flex-col px-2 py-2   gap-2 sm:gap-4 items-start sm:mt-5">
                <div className='w-full  flex flex-col  gap-4 md:gap-6 self-start'>
                  <div className='flex gap-4 sm:gap-4 w-full '>
                    <ReputationBadge score={92} imagesrc={user?.image || null} size="xxl" className={' mt-4 sm:mt-2 ml-2'} />
                    <div className="flex flex-1 cursor-default self-end md:self-center flex-col max-sm:px-2 gap-2">
                      <div className='w-full sm:mx-auto  max-w-120 mx-0   flex justify-between gap-4 sm:gap-8   '>
                        <h1 className=" text-[16px]   sm:text-xl font-semibold sm:font-bold  text-white flex items-center gap-0">
                          {user?.name}<BearBadge />
                          {/* <ShieldCheck className="w-5 h-5 text-purple-500" /> */}
                        </h1>
                      </div>
                      <div className=" w-full sm:mx-auto  max-w-120 mx-0   flex justify-between gap-4 sm:gap-8 ">
                        <StatItem label="Total Likes" value={totalLikes || 0} colorClass="text-purple-400" />
                        {/* <StatItem onClick={() => router.push(`/user/@${user?.username}/connections`)} label={followCount.followers > 1 ? "Followers" : "Follower"} value={followCount.followers || 0} colorClass="text-green-400" />
                       
                        <StatItem onClick={() => router.push(`/user/@${user?.username}/connections`)} label="following" value={followCount.following || 0} colorClass="text-blue-400" /> */}
                      </div>
                    </div>
                  </div>



                </div>



                <div className="flex-1 flex flex-col gap-6 pl-2 sm:pl-4 max-sm:pr-2">
                  <div className=" space-y-4">
                    <p className="text-zinc-200 text-sm sm:text-base font-medium whitespace-pre-line leading-relaxed">
                      {user?.bio || "write something about yourself..."}
                    </p>

                  </div>


                </div>


                {/* <div className="flex w-full flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className=" w-full flex items-center self-start gap-3 ">
                    <FollowButton username={user?.username} following={isFollowing} isFollowing={user?.isFollowing} setFollowing={setIsFollowing} setFollowCount={setFollowCount} style />
                    
                  </div>
                </div> */}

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
              <div className="space-y-4 flex flex-col w-full    mx-auto ">
                <div className="flex items-center justify-between gap-2 text-zinc-500">
                  <span className='text-sm text-zinc-300 px-2 py-1 font-semibold rounded-full bg-purple-700 font-medium'>
                    {totalanonymousPosts.current} Hidden Posts
                  </span>
                  <span className="text-sm text-zinc-500 font-medium">
                    Total {totalPosts} {totalPosts === 1 ? "Post" : "Posts"}
                  </span>
                </div>


                {posts.length === 0 && !postLoading && (
                  <div className="w-full flex flex-col gap-2 justify-center rounded-lg sm:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 text-center">
                    <h2 className="text-xl flex items-center justify-center gap-1 font-semibold text-white ">
                      No posts yet...
                    </h2>
                    <p className="text-[12px] sm:text-sm text-zinc-400 mb-4">
                      "This user hasn't posted anything yet."
                    </p>
                  </div>


                )}
                {posts.map((post) => {


                  return (
                    <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} isFollowing={true} />
                  )
                })}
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

"use client"
import { motion } from 'motion/react';
import { Home, Globe, Users, User, Settings, Plus, Bell, Search, Eye, TrendingUp, Star, MessageSquare, Heart, Flag, MoreHorizontal, Award } from 'lucide-react';
import { GlassCard } from '../../components/landingPage/GlassCard';
import { useEffect, useRef, useState } from 'react';
import { PostCard } from './postCard';
import { ReputationBadge } from './ReputationBadge';
import axios from 'axios';
import LoginModal from '../login/loginModel';
import { useSession } from 'next-auth/react';
// --- Components ---

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <motion.div
    whileHover={{ x: 5 }}
    className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${active ? 'text-purple-500 bg-purple-500/10' : 'text-zinc-500 hover:text-purple-400 hover:bg-white/5'
      }`}
  >
    <Icon className="w-6 h-6" />
    <span className="hidden xl:block font-medium">{label}</span>
  </motion.div>
);





const RightSidebarSection = ({ title, children }) => (
  <GlassCard className="p-5 mb-4 border-white/5 max-h-[calc(100vh-5rem)] overflow-y-auto" hoverEffect={false}>
    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center justify-between">
      {title}
      <TrendingUp className="w-4 h-4 text-purple-500" />
    </h3>
    <div className="space-y-4">
      {children}
    </div>
  </GlassCard>
);

// --- Page Component ---

export default function Feed() {
  const [posts, setPosts] = useState([])

  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef(null)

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

      if (data.length < 50) {
        setHasMore(false)
      }
     
      
      setPosts(prev => {
        const newPosts = data.filter(
          newPost => !prev.some(p => p.id === newPost.id)
        )
        return [...prev, ...newPosts]
      })

      setPage(prev => prev + 1)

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
    <div className="min-h-screen bg-[#0B0B12] text-zinc-100 font-inter">
      {/* Navbar */}


      <div className="max-w-[1440px] mx-auto pt-0 px-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Sidebar - Desktop */}
        {/* <aside className="hidden md:block sticky top-20 h-[calc(100vh-5rem)] w-16 xl:w-64 space-y-2">
          <SidebarItem icon={Home} label="Home" active />
          <SidebarItem icon={Globe} label="Global Feed" />
          <SidebarItem icon={Users} label="Following" />
          <SidebarItem icon={User} label="Profile" />
          <div className="pt-4 mt-4 border-t border-white/5">
            <SidebarItem icon={Settings} label="Settings" />
          </div>
        </aside> */}

        {/* Center Feed */}
        <main className="col-span-2  w-full mx-auto pb-24 md:pb-0">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-bold font-poppins">Your Feed</h1>
            <div className="flex gap-2">
              <button className="px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/5 text-xs font-bold text-zinc-400 hover:text-white transition-colors">Latest</button>
              <button className="px-2 sm:px-4  py-1 sm:py-1.5 rounded-full bg-purple-500/10 text-xs font-bold text-purple-400">Popular</button>
            </div>
          </div>



          {/* Posts List */}
          <div className="space-y-4 max-w-[640px] mx-auto ">
            {posts.map((post,) => {


              return (
                <PostCard key={post.id} post={post} handleReaction={handleReaction} setPosts={setPosts} />
              )
            })}
            <div ref={loaderRef} className="h-10" />
            {loading && (
              <p className="text-center text-zinc-500 py-4">
                Loading more posts...
              </p>
            )}
          </div>
        </main>

        {/* Right Sidebar - Desktop */}
        <aside className="hidden lg:block sticky top-20 max-h-[calc(100vh-5rem)] overflow-hidden space-y-6">
          <RightSidebarSection title="Reputation Leaderboard">
            {[
              { name: "Mystic_X", score: 985, rep: 99 },
              { name: "Ghost_Writer", score: 942, rep: 95 },
              { name: "Void_Master", score: 890, rep: 91 },
              { name: "Mystic_X", score: 985, rep: 99 },
              { name: "Ghost_Writer", score: 942, rep: 95 },
              { name: "Void_Master", score: 890, rep: 91 },
              { name: "Mystic_X", score: 985, rep: 99 },
              { name: "Ghost_Writer", score: 942, rep: 95 },
              { name: "Void_Master", score: 890, rep: 91 },
              { name: "Mystic_X", score: 985, rep: 99 },
              { name: "Ghost_Writer", score: 942, rep: 95 },
              { name: "Void_Master", score: 890, rep: 91 }
            ].map((u, i) => (
              <div key={i} className="flex items-center gap-3 group cursor-pointer">
                <div className="text-xs font-bold text-zinc-600 w-4">{i + 1}</div>
                <div className="w-10 h-10">
                  <ReputationBadge score={u.rep} size="sm" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-zinc-200 group-hover:text-purple-400 transition-colors">{u.name}</div>
                  <div className="text-[10px] text-zinc-500">{u.score} Rep Points</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
            ))}
            <button className="w-full py-2 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors mt-2">View Full Leaderboard</button>

          </RightSidebarSection>


          {/* <RightSidebarSection title="Trending Echoes">
            {[
              { tag: "#PrivacyFirst", count: "12.4k posts" },
              { tag: "#DigitalReputation", count: "8.2k posts" },
              { tag: "#ShadowProtocol", count: "5.1k posts" }
            ].map((t, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="text-sm font-bold text-zinc-200 group-hover:text-purple-400 transition-colors">{t.tag}</div>
                <div className="text-xs text-zinc-500">{t.count}</div>
              </div>
            ))}
          </RightSidebarSection> */}

          <footer className="px-4 text-[10px] text-zinc-600 flex flex-wrap gap-x-4 gap-y-2">
            <a href="#" className="hover:text-zinc-400">Privacy</a>
            <a href="#" className="hover:text-zinc-400">Terms</a>
            <a href="#" className="hover:text-zinc-400">Support</a>
            <span>© 2026 UNSEEN</span>
          </footer>
        </aside>
      </div>



    </div>
  );
};

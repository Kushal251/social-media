"use client"
import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Star, Shield, Zap, TrendingUp, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';


export const Hero = () => {
  const router = useRouter()
  return (
    <section id='hero' className="relative min-h-[50vh] flex items-center justify-center pt-10 pb-20 px-6 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.15)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[20%] -right-[10%] w-[30%] h-[30%] bg-indigo-900/20 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold tracking-widest uppercase mb-6">
            <Zap className="w-3 h-3" />
            Social evolution is here
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white font-poppins leading-[1.1] mb-4 tracking-tight">
            Be Seen. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">Stay Unseen.</span>
          </h1>
          
          <p className="text-zinc-400 text-sm md:text-lg leading-relaxed max-w-xl mb-6 font-inter">
            Post anonymously, follow people, rate profiles, and build your digital reputation without ever revealing your identity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-4 py-2 bg-purple-600 text-white font-bold rounded-2xl shadow-[0_20px_40px_-15px_rgba(124,58,237,0.5)] hover:bg-purple-500 hover:scale-[1.02] transition-all duration-300  active:scale-95">
              Get Started Now
            </button>
            <button onClick={()=> router.push("/home")} className="px-4 py-2 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:bg-white/10 transition-all  active:scale-95">
              Explore Global Feed
            </button>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-[#0B0B12] bg-zinc-800 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&auto=format&fit=crop`} 
                    alt="User" 
                  />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <span className="text-white font-bold">12k+</span>
              <span className="text-zinc-500 ml-1">users joined this week</span>
            </div>
          </div>
        </motion.div>

        <div className="relative h-full lg:block hidden">
          {/* Hero UI Mockups */}
          <div className="relative h-full w-full">
            {/* Main Mockup - Anonymous Post */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="absolute top-0 right-0 w-[80%]"
            >
              <GlassCard className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                    U
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Unseen User #829</h4>
                    <p className="text-zinc-500 text-xs">Posted 2h ago • San Francisco</p>
                  </div>
                  <div className="ml-auto bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    HIGH REP
                  </div>
                </div>
                <p className="text-zinc-200 text-sm leading-relaxed mb-6">
                  Just realized that true freedom in social media isn't about showing off your life, it's about speaking your truth without judgment. 🎭
                </p>
                <div className="flex items-center gap-6 text-zinc-500">
                  <div className="flex items-center gap-2 hover:text-purple-400 cursor-pointer transition-colors">
                    <MessageSquare className="w-4 h-4" /> <span className="text-xs">124</span>
                  </div>
                  <div className="flex items-center gap-2 hover:text-purple-400 cursor-pointer transition-colors">
                    <TrendingUp className="w-4 h-4" /> <span className="text-xs">Trending</span>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3 h-3 ${s <= 4 ? "text-yellow-500 fill-yellow-500" : "text-zinc-600"}`} />
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Reputation Badge Mockup */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -bottom-0 -left-10 w-48"
            >
              <GlassCard className="p-4 border-purple-500/30 shadow-[0_0_30px_rgba(124,58,237,0.2)]">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-purple-600/20 flex items-center justify-center mb-3">
                    <Shield className="w-8 h-8 text-purple-500" />
                  </div>
                  <span className="text-xs text-zinc-400 font-medium mb-1">Reputation Score</span>
                  <span className="text-2xl font-black text-white">982</span>
                  <div className="mt-2 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-[90%] h-full bg-purple-500" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Global Feed Activity */}
            <motion.div
              animate={{ 
                y: [15, 0, 15],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute top-45 -right-12 w-56"
            >
              <GlassCard className="p-4 border-white/5 backdrop-blur-xl">
                <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Live Feed</h5>
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[10px] text-zinc-400">
                        {i === 1 ? "👁️" : "💬"}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-200">New post in <span className="text-purple-400">#Privacy</span></span>
                        <span className="text-[8px] text-zinc-500">Just now</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

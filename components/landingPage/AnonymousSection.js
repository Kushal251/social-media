"use client"
import { motion } from 'motion/react';
import { ShieldCheck, EyeOff, Lock } from 'lucide-react';
import { GlassCard } from './GlassCard';

export const AnonymousSection = () => {
  return (
    <section className="py-12 px-6 relative bg-[#0B0B12]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Mock UI */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-10 bg-purple-600/10 blur-[100px] rounded-full" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <GlassCard className="p-0 overflow-hidden border-purple-500/20">
              <div className="bg-white/5 border-b border-white/10 p-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] text-zinc-500 font-mono">unseen_protocol_v1.0</div>
              </div>
              
              <div className="p-8 space-y-8">
                {/* Mock User Activity */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500">
                      <EyeOff className="w-5 h-5" />
                    </div>
                    <div className="h-4 w-32 bg-white/5 rounded-full" />
                    <div className="h-4 w-16 bg-purple-500/20 rounded-full ml-auto" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-white/10 rounded-full" />
                    <div className="h-3 w-[80%] bg-white/10 rounded-full" />
                  </div>
                </div>

                <div className="p-6 bg-purple-600/5 border border-purple-500/20 rounded-xl relative overflow-hidden group">
                   <div className="flex items-start gap-4">
                      <div className="p-3 bg-purple-600/20 rounded-lg">
                        <Lock className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-1">Identity Encrypted</h4>
                        <p className="text-zinc-500 text-xs">Your real data is hashed and salted at the edge. Even we can't see who you are.</p>
                      </div>
                   </div>
                   <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl rounded-full" />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center px-4">
                    <div className="h-2 w-24 bg-zinc-700 rounded-full" />
                  </div>
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Floating element */}
            <motion.div
              animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 p-4 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Active Stealth Mode</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center mb-4">
            <EyeOff className="w-6 h-6 text-purple-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white font-poppins mb-5 leading-tight">
            Anonymous Outside.<br />
            <span className="text-purple-500">Accountable Inside.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-10 font-inter">
            We believe that anonymity shouldn't mean a lack of responsibility. While your identity remains hidden from the public, your actions contribute to your reputation score.
          </p>
          
          <ul className="space-y-2">
            {[
              { title: "Followers see posts, not you", desc: "Your content is distributed based on interest, not popularity contests." },
              { title: "Zero Data Tracking", desc: "We don't sell your data because we don't even know whose it is." },
              { title: "Reputation persistence", desc: "Your score follows your alias, giving weight to your voice." }
            ].map((item) => (
              <li key={item.title} className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

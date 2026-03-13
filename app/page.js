"use client"
import { AnonymousSection } from "@/components/landingPage/AnonymousSection";
import { CTASection } from "@/components/landingPage/CTASection";
import { Hero } from "@/components/landingPage/Hero";
import { HowItWorks } from "@/components/landingPage/HowItWorks";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from 'motion/react';
import { Eye } from "lucide-react";
import LoginModal from "./login/loginModel";
export default function Home() {
  const router = useRouter();
  const { data: session } = useSession();
const [showLogin, setShowLogin] = useState(false)
  useEffect(() => {
    if (session) {
      router.push("/home");
    }

  }, [session]);
  
  return (
    <div className="flex flex-col  max-w-7xl mx-auto w-full">
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 bg-black py-2">
        <div className="max-w-7xl mx-auto flex items-center  justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="p-2 bg-purple-600 rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.5)] group-hover:shadow-[0_0_25px_rgba(124,58,237,0.8)] transition-all">
              <Eye className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white font-poppins">UNSEEN</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#" className="hover:text-purple-400 transition-colors">Features</a>
            <a href="#howtowork" className="hover:text-purple-400 transition-colors">How it works</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Reputation</a>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <button onClick={() => setShowLogin(true)} className="px-5 py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors active:scale-95"  >
              Login
            </button>
            <button onClick={() => setShowLogin(true)} className="px-5 py-2 text-sm font-semibold text-white bg-purple-600 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.4)] hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] transition-all  active:scale-95">
              Get Started
            </button>
          </motion.div>
        </div>
      </nav>
      <Hero />
      <HowItWorks />
      <AnonymousSection />
      <CTASection />
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </div>
  );
}

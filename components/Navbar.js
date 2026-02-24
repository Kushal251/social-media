"use client"

import { Bell, Eye, Plus, Search, LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useRef, useEffect, use } from "react"
import { signOut, useSession } from "next-auth/react"
import { motion } from 'motion/react';

import { useModal } from "@/context/ModalContext"

import PostModal from "./modals/postModel"
export const Navbar = () => {
  const router = useRouter()
  const { data: session } = useSession()
  const [createOpen, setCreateOpen] = useState(false)
  const [open, setOpen] = useState(false)
  const { openLogin, openConfirm } = useModal()
  const dropdownRef = useRef(null)

  // 🔥 Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])
  const optimizeimage = (url) => {
    if (!url) return ""
    return url.replace("upload/", "upload/w_200,h_200,c_fill/")
  } 

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B12]/90 border-b border-white/5 h-16">
      <div className="max-w-[1440px] mx-auto h-full px-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="p-1.5 bg-purple-600 rounded-lg">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white hidden sm:block">
            Unseen.Media
          </span>
        </div>

        {/* Right Side */}
        {!session?.user ? (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <button onClick={() => openLogin()} className=" px-2 py-1 sm:px-5 sm:py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors active:scale-95"  >
              Login
            </button>
            <button onClick={() => openLogin()} className="px-2 py-1 sm:px-5 sm:py-2 text-sm font-semibold text-white bg-purple-600 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.4)] hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] transition-all  active:scale-95">
              Get Started
            </button>
          </motion.div>) :
          <div className="flex items-center gap-4">
            {/* Notification */}
            <button className="p-2 text-zinc-400 hover:text-purple-400 transition">
              <Bell className="w-6 h-6" />
            </button>

            {/* Create Button */}
            <button
              onClick={() => setCreateOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-full text-sm transition"
            >
              <Plus className="w-4 h-4" /> Create
            </button>

            {/* Profile Avatar */}
            < div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setOpen(!open)}
                className="w-8 h-8 rounded-full border border-purple-500/50 p-[1px] cursor-pointer"
              >
                <img
                  src={optimizeimage(session?.user?.image)}
                  alt="Avatar"
                  className="rounded-full"
                />
              </div>

              {/* 🔥 Dropdown */}
              {open && (
                <div className="absolute right-0 mt-3 w-30 sm:w-44 bg-[#141420] border border-white/10 rounded-xl shadow-xl overflow-hidden">

                  <button
                    onClick={() => {
                      router.push("/profile")
                      setOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-2 sm:px-4 py-3 text-[13px] sm:text-sm text-zinc-300 hover:bg-purple-500/10 hover:text-purple-400 transition"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>

                  <button
                    onClick={() => {
                      openConfirm({
                        title: "Logout",
                        message: "Are you sure you want to logout?",
                        onConfirm: () => signOut()
                      })
                    }}
                    className="w-full flex items-center gap-3 px-2 sm:px-4 py-3 text-[13px] sm:text-sm text-zinc-300 hover:bg-red-500/10 hover:text-red-400 transition"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>

                </div>
              )}
            </div>
          </div>}
      </div>
      {createOpen && <PostModal mode="create" onClose={()=>setCreateOpen(false)}/>}
    </nav >
  )
}
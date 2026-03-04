"use client"

import { Bell, Eye, Plus, Search, LogOut, User, Menu, TrendingUp, X, Home, Settings, PlusCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useRef, useEffect, use } from "react"
import { signOut, useSession } from "next-auth/react"
import { motion } from 'motion/react';
import NotificationPopup from "./NotificationPopup"
import { useModal } from "@/context/ModalContext"
import { usePathname } from "next/navigation";
import PostModal from "./modals/postModel"
import axios from "axios"
import EnablePush from "./EnablePush"
export const Navbar = () => {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: session } = useSession()
  const pathname = usePathname();
  const [open, setOpen] = useState(false)
  const { openLogin, openConfirm, openCreate } = useModal()
  const isLoggedIn = !!session?.user?.id
  const dropdownRef = useRef(null)
  const [unreadCounts, setUnreadCounts] = useState({
    FOLLOW: 0,
    LIKE_POST: 0,
    COMMENT: 0,
    LIKE_COMMENT: 0,
  });
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const total =
      unreadCounts.FOLLOW +
      unreadCounts.LIKE_POST +
      unreadCounts.COMMENT +
      unreadCounts.LIKE_COMMENT;

    if (total > 0) {
      setShowPopup(true);
    }
  }, [unreadCounts, pathname]);
  useEffect(() => {
    if (!isLoggedIn) {
      setUnreadCounts({
        FOLLOW: 0,
        LIKE_POST: 0,
        COMMENT: 0,
        LIKE_COMMENT: 0,
      });
      return;
    }
    async function fetchUnreadCounts() {
      try {
        const res = await axios.get("/api/notifications/unread-count");
        if (res.status === 200) {
          setUnreadCounts({
            FOLLOW: res.data.counts.find(c => c.type === "FOLLOW")?._count.type || 0,
            LIKE_POST: res.data.counts.find(c => c.type === "LIKE_POST")?._count.type || 0,
            COMMENT: res.data.counts.find(c => c.type === "COMMENT")?._count.type || 0,
            LIKE_COMMENT: res.data.counts.find(c => c.type === "LIKE_COMMENT")?._count.type || 0,
          });
        }
      }
      catch (error) {
        console.error("Failed to fetch unread counts", error);
      }
    }
    fetchUnreadCounts();
  }, [isLoggedIn, pathname]);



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
      {session?.user &&  <EnablePush />}
      
      <div className="max-w-[1440px] mx-auto h-full px-4 flex items-center justify-between">

        {/* Logo */}
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="sm:hidden p-1 text-zinc-400 hover:text-white transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <button onClick={()=> router.push('/home')} className="flex  cursor-pointer items-center gap-2 active:scale-98 transition">
            <div className=" rounded-lg hidden sm:block">
              <img
                src="https://res.cloudinary.com/dsb5aq7d2/image/upload/v1772607684/logo_besyea.png"
                alt="Logo"
                className="w-10 h-10 rounded-lg"
              />
            </div>
            <span  className="text-[16px] sm:text-lg font-bold font-mono text-white">
              UnseenPost.me
            </span>
          </button>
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
            <button onClick={() => router.push("/notifications")} className=" relative p-2 text-zinc-400 hover:text-purple-400 transition">
              <Bell className="w-6 h-6" />
              {showPopup && (
                <NotificationPopup
                  unreadCounts={unreadCounts}
                  onClose={() => setShowPopup(false)}
                />
              )}
            </button>

            {/* Create Button */}
            <button
              onClick={() => openCreate({ mode: "create" })}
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
                    className="w-full flex items-center gap-3 px-2 cursor-pointer sm:px-4 py-3 text-[13px] sm:text-sm text-zinc-300 hover:bg-purple-500/10 hover:text-purple-400 transition"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => openCreate({ mode: "create" })}
                    className=" w-full  text-[13px] sm:text-sm px-2 sm:px-4  py-3  cursor-pointer  flex  hover:bg-blue-500/10 hover:text-blue-400  gap-1 "
                  >
                    <PlusCircle className="h-5 w-5" />
                    Create Post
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
      {/* 🌙 Mobile Side Drawer */}
      {/* 🌙 Mobile Side Drawer */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 sm:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed top-0 left-0 h-full w-64 bg-[#0B0B12] border-r border-white/10 z-50 sm:hidden"
          >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
              <span className="text-white font-bold text-[17px]">{session?.user?.name ? `Hi! ${session?.user?.name.toUpperCase()}` : "Guest"}</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col p-2 ">
              <button
                onClick={() => {
                  router.push("/home")
                  setMobileOpen(false)
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-purple-500/10 hover:text-purple-400 transition"
              >
                <Home className="w-5 h-5" />
                Home Feed
              </button>
              {isLoggedIn && (
                <>

                  <button
                    onClick={() => {
                      router.push("/profile")
                      setMobileOpen(false)
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-blue-500/10 hover:text-blue-400 transition"
                  >
                    <User className="w-5 h-5" />
                    Profile
                  </button>
                  <button
                    onClick={() => openCreate({ mode: "create" })}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-green-500/10 hover:text-green-400 transition"
                  >
                    <Plus className="w-5 h-5" />
                    Create Post
                  </button>
                  <button
                    onClick={() => {
                      router.push("/notifications")
                      setMobileOpen(false)
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-purple-500/10 hover:text-purple-400 transition"
                  >
                    <Bell className="w-5 h-5" />
                    Notifications
                  </button>

                  <button
                    onClick={() => {
                      openConfirm({
                        title: "Logout",
                        message: "Are you sure you want to logout?",
                        onConfirm: () => signOut()
                      })

                    }}
                    className="flex items-center gap-3 px-4 py-3 mt-auto rounded-xl text-zinc-300 hover:bg-red-500/10 hover:text-red-400 transition"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>


              )}




              {/* <button
                onClick={() => {
                  router.push("/trending")
                  setMobileOpen(false)
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-orange-500/10 hover:text-orange-400 transition"
              >
                <TrendingUp className="w-5 h-5" />
                Trending
              </button> */}
              {/* // add setting link */}
              {/* <button
                onClick={() => {
                  router.push("/settings")
                  setMobileOpen(false)
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-blue-500/10 hover:text-blue-400 transition"
              >
                <Settings className="w-5 h-5" />
                Settings
              </button> */}

            </div>
          </motion.div>
        </>
      )}
    </nav >
  )
}
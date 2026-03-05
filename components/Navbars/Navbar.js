"use client"

import { Bell, Eye, Plus, Search, LogOut, User, Menu, TrendingUp, X, Home, Settings, PlusCircle, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useRef, useEffect, use } from "react"
import { useSession } from "next-auth/react"
import { motion } from 'motion/react';
import NotificationPopup from "../NotificationPopup"
import { useModal } from "@/context/ModalContext"
import { usePathname } from "next/navigation";

import NotificationNavbar from "./notificationNav"
import NavprofileIcon from "./navprofileIcon"
import MobilesideBar from "./MobilesideBar"
import ProfileNavbar from "./ProfileNavbar"
import NotificationIcon from "./notificationIcon"
import UserNavbar from "./userNavbar"
export const Navbar = () => {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: session } = useSession()
  const pathname = usePathname();
  
  const { openLogin, openCreate } = useModal()
  const isNotificationPage = pathname.startsWith("/notifications");
  const isProfilePage = pathname.startsWith("/profile");
  const isUserPage = pathname.startsWith("/user");
 

 
  


  // 🔥 Close when clicking outside
  
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B12]/90 border-b border-white/5 h-16">
      {/* {session?.user && <EnablePush />} */}

      <div className="max-w-[1440px] mx-auto h-full px-4 flex items-center justify-between">
        {(isNotificationPage && !isProfilePage) ? (
            <NotificationNavbar/>
          ) : isProfilePage ? (<ProfileNavbar/>): isUserPage ? (<UserNavbar/>) : (
          <>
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
              <button onClick={() => router.push('/home')} className="flex  cursor-pointer items-center gap-2 active:scale-98 transition">
                <div className=" rounded-lg hidden sm:block">
                  <img
                    src="https://res.cloudinary.com/dsb5aq7d2/image/upload/v1772607684/logo_besyea.png"
                    alt="Logo"
                    className="w-10 h-10 rounded-lg"
                  />
                </div>
                <span className="text-[16px] sm:text-lg font-bold font-mono text-white">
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
                <NotificationIcon />
               

                {/* Create Button */}
                <button
                  onClick={() => openCreate({ mode: "create" })}
                  className="hidden sm:flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-full text-sm transition"
                >
                  <Plus className="w-4 h-4" /> Create
                </button>

                {/* Profile Avatar */}
                <NavprofileIcon/>
              </div>}
          </>)}
      </div>

      {/* 🌙 Mobile Side Drawer */}
      {/* 🌙 Mobile Side Drawer */}
       {mobileOpen && (<MobilesideBar  setMobileOpen={setMobileOpen}/>)}
    </nav >
  )
}
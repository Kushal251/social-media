import React from 'react'
import { Bell, Home, LogOut, Plus, User, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { motion } from 'motion/react';
import { useModal } from '@/context/ModalContext'
export default function MobilesideBar({ setMobileOpen }) {
    const router = useRouter()
  
    const { data: session } = useSession()
    const { openLogin, openConfirm, openCreate } = useModal()
    const isLoggedIn = !!session?.user?.id
    return (
        <>
                {/* Backdrop */ }
                < motion.div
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

    )
}


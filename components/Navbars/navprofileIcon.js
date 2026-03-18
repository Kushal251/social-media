"use client"
import { useModal } from '@/context/ModalContext'
import { LogOut, PlusCircle, User } from 'lucide-react'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { signOut } from 'next-auth/react'

export default function NavprofileIcon() {
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef(null)
    const router = useRouter()
    const { data: session } = useSession()
    const { openConfirm, openCreate } = useModal()

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])
    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => {
                    setOpen(!open);
                    router.prefetch(`/profile`)
                }}
                onTouchStart={() => router.prefetch(`/profile`)}
                className="w-8 h-8 rounded-full border border-purple-500/50 p-[1px] cursor-pointer"
            >
                {session?.user?.image ? (
                    <Image
                        src={session.user.image}
                        alt="Avatar"
                        fill
                        className="rounded-full"
                    />
                ) : <User className="w-full h-full text-purple-500" />}
            </button>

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
    )
}

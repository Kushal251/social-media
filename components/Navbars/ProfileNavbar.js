"use client"

import { useModal } from "@/context/ModalContext";
import { ArrowLeft, ChevronDown, ChevronUp, Plus } from "lucide-react"
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"
import React, { useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function ProfileNavbar() {
  const router = useRouter();
  const { openCreate,openConfirm } = useModal();
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const dropdownRef = useRef(null);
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
    <nav className="fixed  flex justify-between  top-0  left-0 right-0 z-50 bg-[#0B0B12]/90 border-b border-white/5 h-16 items-center px-4">

      <button
        onClick={() => router.push("/home")}
        className="p-2  text-zinc-400 hover:text-white rounded-full active:bg-zinc-400 transition-all delay-75"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setOpen(!open)}
          className="max-w-60 truncate text-nowrap font-semibold cursor-pointer flex items-center gap-1"
        >
          @{session?.user?.username} {open ? <ChevronUp className="inline-block w-6 h-6 text-zinc-400" /> : <ChevronDown className="inline-block w-6 h-6 text-zinc-400" />}
        </div>

        {/* 🔥 Dropdown */}
        {open && (
          <div className="absolute right-0 mt-3 w-30 sm:w-44 bg-[#141420] border border-white/10 rounded-xl shadow-xl overflow-hidden">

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
      <button
        onClick={() => openCreate({ mode: "create" })}
        className="flex items-center  font-bold sm:px-4 py-2 rounded-full text-sm transition"
      >
        <Plus className="w-6 h-6" />
      </button>


    </nav>
  )
}
"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import NavprofileIcon from "./navprofileIcon"
import { useEffect, useState } from "react"
import { pathname } from "next/navigation"

export default function NotificationNavbar() {
  const router = useRouter()


  return (
    <nav className="fixed  flex justify-between top-0  left-0 right-0 z-50 bg-[#0B0B12]/90 border-b border-white/5 h-16 flex items-center px-4">

      <button
        onClick={() => {
          router.back();
          window.scrollTo(0, 0);
        }}

        className="p-2  text-zinc-400 hover:text-white rounded-full active:bg-zinc-400 transition-all delay-75"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <span className="ml-4 text-white font-semibold text-lg">
        Notifications
      </span>
      <NavprofileIcon />

    </nav>
  )
}
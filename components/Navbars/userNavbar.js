"use client"

import { useModal } from "@/context/ModalContext";
import { ArrowLeft, ChevronDown, ChevronUp, Plus } from "lucide-react"

import { useRouter } from "next/navigation"
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";

import NotificationIcon from "./notificationIcon";
import NavprofileIcon from "./navprofileIcon";

export default function UserNavbar() {
    const router = useRouter();
    const { openLogin } = useModal();
    const params = useParams();
    const { data: session } = useSession();
    const username = params.username;
    const decodedUsername = decodeURIComponent(username);






    return (
        <nav className="fixed  flex justify-between  top-0  left-0 right-0 z-50 bg-[#0B0B12]/90 border-b border-white/5 h-16 items-center px-4">

            <button
                onClick={() => {
                    router.back();
                    window.scrollTo(0, 0);
                }}
                className="p-2  text-zinc-400 hover:text-white rounded-full active:bg-zinc-400 transition-all delay-75"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>


            <div

                className="max-w-60 truncate text-nowrap font-semibold"
            >
                {decodedUsername}
            </div>
            {session?.user ? <div className="flex items-center gap-4">
                <NotificationIcon />
                <NavprofileIcon />
            </div> : <button onClick={() => openLogin()} className=" px-2 py-1 sm:px-5 sm:py-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors active:scale-95"  >
                Login
            </button>}





        </nav>
    )
}
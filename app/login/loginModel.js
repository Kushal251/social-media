"use client"

import { motion, AnimatePresence } from "motion/react"
import { signIn, useSession } from "next-auth/react"
import { X } from "lucide-react"
import LoginBtn from "./login-btn"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import InstagramWarning from "@/components/InstagramWarning"

export default function LoginModal({ isOpen, onClose }) {
  const router = useRouter()
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user?.id;
     const [show, setShow] = useState(false)
    
 useEffect(() => {
        const ua = navigator.userAgent || ""
    
        if (ua.includes("Instagram")) {
        //   const dismissed = sessionStorage.getItem("insta-warning")
            setShow(true)
        }
      }, [])
    if(session) {
        return null
    }

  return (
    <AnimatePresence>
      {show && (
        <InstagramWarning onClose={onClose} />
      )}
      {isOpen && !show && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => {
              if (!isLoggedIn) {
                router.push("/home");
                console.log("hellow");

                onClose();
                return;
              }
              onClose();


            }}
            className="fixed inset-0  bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div

            className="fixed inset-0  flex items-center justify-center z-50"
          >
            <div className="w-[380px] m bg-[#111118] border border-white/10  rounded-xl sm:rounded-2xl p-6 shadow-2xl relative">

              {/* Close */}
              <button
                onClick={() => {
                  if (!isLoggedIn) {
                    router.push("/home");
                    
                    onClose();
                    return;
                  }
                  onClose();


                }}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X size={18} />
              </button>

              <h2 className="text-xl font-semibold text-white mb-2">
                Join Unseen
              </h2>

              <p className="text-sm text-zinc-400 mb-6">
                Login/SignUp to react, post, and build your profile.
              </p>

              
              <LoginBtn />

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
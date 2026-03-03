"use client"

import { useEffect, useState } from "react"

export default function InstagramWarning({onClose}) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const ua = navigator.userAgent || ""

    if (ua.includes("Instagram")) {
    //   const dismissed = sessionStorage.getItem("insta-warning")
        setShow(true)
    }
  }, [])

      const closeModal = () => {
        // sessionStorage.setItem("insta-warning", "1")
        setShow(false)
        // if onclo is a function, call it
        if (typeof onClose === "function") {
          onClose()
        }
        
      }

  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-6">
      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-md w-full text-center space-y-5">

        <h2 className="text-lg font-semibold text-white">
          Better in Your Browser
        </h2>

        <p className="text-sm text-zinc-400">
          Google login works smoother in Chrome or Safari.
        </p>

        <a
          href="intent://unseenpost.me#Intent;scheme=https;package=com.android.chrome;end;"
          className="block w-full py-3 rounded-xl bg-purple-600 text-white"
        >
          Open in Browser
        </a>

        <button
          onClick={closeModal}
          className="w-full py-3 rounded-xl bg-zinc-800 border border-white/10 text-zinc-300"
        >
          Continue Here
        </button>

      </div>
    </div>
  )
}
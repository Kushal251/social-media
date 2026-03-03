"use client"

import { useEffect, useState } from "react"

export default function OpenInBrowser() {
  const [isAndroid, setIsAndroid] = useState(false)

  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) {
      setIsAndroid(true)
    }
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-xl font-semibold">
          Open in Your Browser
        </h1>

        {isAndroid ? (
          <a
            href="intent://unseenpost.me#Intent;scheme=https;package=com.android.chrome;end;"
            className="block w-full py-3 rounded-xl bg-purple-600"
          >
            Open in Chrome
          </a>
        ) : (
          <p className="text-zinc-400 text-sm">
            Tap ⋮ → Open in Safari
          </p>
        )}
      </div>
    </div>
  )
}
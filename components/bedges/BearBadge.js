"use client"

import Image from "next/image"

export default function BearBadge({ size = 32 }) {
  return (
    <span
      className="relative inline-flex items-center justify-center ml-1"
      style={{ width: size, height: size }}
    >
      <Image
        src="https://res.cloudinary.com/dsb5aq7d2/image/upload/v1772568117/bear_f2tk5e.png"
        alt="Bear Badge"
        fill
        className="object-cover rounded-full"
      />
    </span>
  )
}
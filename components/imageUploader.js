"use client"

import { useState, useRef,useEffect } from "react"

export default function ImageUploader({ onSelect, image }) {
  const [preview, setPreview] = useState(image || null)
  const [openMenu, setOpenMenu] = useState(false)
  const fileInputRef = useRef(null)
  useEffect(() => {
  const handleClickOutside = () => setOpenMenu(false)
  if (openMenu) {
    document.addEventListener("click", handleClickOutside)
  }
  return () => {
    document.removeEventListener("click", handleClickOutside)
  }
}, [openMenu])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      alert("File must be under 2MB")
      return
    }

    setPreview(URL.createObjectURL(file))
    onSelect(file)
    setOpenMenu(false)
  }

  const handleRemove = () => {
    setPreview(null)
    onSelect(null)
    setOpenMenu(false)
  }

  return (
    <div className="flex flex-col items-center gap-4 relative">

      {/* Avatar */}
      <div
        onClick={() => setOpenMenu(!openMenu)}
        className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#7C3AED] shadow-lg cursor-pointer relative"
      >
        {preview ? (
          <img src={preview} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#12121A] flex items-center justify-center text-gray-400">
            Upload
          </div>
        )}
      </div>

      {/* Dropdown Menu */}
      {openMenu && (
        <div className="absolute top-32 bg-[#12121A] border border-white/10 rounded-xl shadow-xl w-40 overflow-hidden z-50">
          <button
            onClick={() => fileInputRef.current.click()}
            className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition"
          >
            Import Photo
          </button>

          {preview && (
            <button
              onClick={handleRemove}
              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition"
            >
              Remove Photo
            </button>
          )}
        </div>
      )}

      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  )
}

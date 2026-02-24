"use client"

import { useEffect, useRef } from "react"

export default function ConfirmModal({
    title,
    message,
    onConfirm,
    onCancel,
}) {
    const modalRef = useRef(null)

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") onCancel()
        }

        const handleOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                onCancel()
            }
        }

        document.addEventListener("keydown", handleEsc)
        document.addEventListener("mousedown", handleOutside)

        return () => {
            document.removeEventListener("keydown", handleEsc)
            document.removeEventListener("mousedown", handleOutside)
        }
    }, [onCancel])

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div
                ref={modalRef}
                className="w-[90%] max-w-md rounded-2xl bg-zinc-900 border border-white/10 p-6 shadow-2xl"
            >
                <h2 className="text-lg font-semibold text-white mb-2">
                    {title}
                </h2>

                <p className="text-sm text-zinc-400 mb-6">
                    {message}
                </p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-sm rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 text-sm rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    )
}
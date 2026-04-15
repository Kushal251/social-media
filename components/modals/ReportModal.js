"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import axios from "axios"
import { BadgeInfo, LaptopMinimalCheck, ShieldCheck, X } from "lucide-react"

const REPORT_REASONS = [
    "Spam",
    "Harassment",
    "Fake Content",
    "Violence",
    "Other"
]

export default function ReportModal({ isOpen, onClose, postId, onSuccess, }) {
    const [selectedReason, setSelectedReason] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState("select")

    const handleSubmit = async () => {
        if (!selectedReason) return

        setLoading(true)
        try {
            await axios.post(`/api/post/${postId}/report`, {
                reason: selectedReason,
                message
            })

            //   onSuccess?.() // remove post
            setStep("success") // 👈 move to thank you screen

        } catch (err) {
            console.error(err)
            if (err.response?.data?.error) {
                setStep("already") // 👈 new step for duplicate report
            }
        } finally {
            setLoading(false)
        }
    }


    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
                >
                    <motion.div className="w-full max-w-md mx-4 rounded-2xl border border-white/10 bg-[#0B0B12]/80 backdrop-blur-xl p-5">

                        {/* Header */}
                        {step !== "success" && (
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold text-white">
                                    Report Post
                                </h2>
                                <button onClick={onClose}>
                                    <X className="text-zinc-400 hover:text-white" />
                                </button>
                            </div>
                        )}

                        {/* Step 1 */}
                        {step === "select" && (
                            <>
                                <div className="space-y-2 mb-4">
                                    {REPORT_REASONS.map((reason) => (
                                        <button
                                            key={reason}
                                            onClick={() => setSelectedReason(reason)}
                                            className={`w-full text-left px-4 py-2 rounded-lg border ${selectedReason === reason
                                                ? "border-purple-500 bg-purple-500/10"
                                                : "border-white/10 hover:border-white/30"
                                                }`}
                                        >
                                            {reason}
                                        </button>
                                    ))}
                                </div>

                                <textarea
                                    placeholder="Add more details (optional)"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full p-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white mb-4"
                                />

                                <button
                                    disabled={!selectedReason}
                                    onClick={() => setStep("confirm")}
                                    className="w-full py-2 rounded-lg bg-purple-600"
                                >
                                    Continue
                                </button>
                            </>
                        )}

                        {/* Step 2 */}
                        {step === "confirm" && (
                            <>
                                <p className="text-sm text-zinc-300 mb-4">
                                    Are you sure you want to report this post?
                                    <br />
                                    <span className="text-xs text-zinc-500">
                                        False reporting may affect your reputation.
                                    </span>
                                </p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setStep("select")}
                                        className="flex-1 py-2 border border-white/10 rounded-lg"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="flex-1 py-2 bg-red-600 rounded-lg"
                                    >
                                        {loading ? "Reporting..." : "Report"}
                                    </button>
                                </div>
                            </>
                        )}
                        {step === "already" && (
                            <div className="flex flex-col items-center text-center py-6">
                                <h2 className="text-xl font-semibold text-white mb-2">
                                  <BadgeInfo className="w-7 h-7 inline-block mr-1 mb-1 text-black border-amber-500 fill-yellow-500" /> Already Reported
                                </h2>

                                <p className="text-zinc-400 text-sm mb-6">
                                    You have already reported this post.
                                    Our team is already reviewing it.
                                </p>

                                <button
                                    onClick={onClose}
                                    className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-500"
                                >
                                    Okay
                                </button>
                            </div>
                        )}

                        {/* Step 3: SUCCESS 🎉 */}
                        {step === "success" && (
                            <div className="flex flex-col items-center text-center py-6">
                                <h2 className="text-xl font-semibold text-white mb-2">
                                    <LaptopMinimalCheck className=" inline-block ml-1 mb-1 " /> Report Submitted
                                </h2>

                                <p className="text-zinc-400 text-sm mb-6">
                                    Thanks for helping keep the community safe <ShieldCheck className="inline-block ml-1 mb-1" />
                                </p>

                                <button
                                    onClick={() => {
                                        onSuccess?.(); // remove post from feed
                                        onClose();

                                    }}
                                    className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-500"
                                >
                                    Done
                                </button>
                            </div>
                        )}

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
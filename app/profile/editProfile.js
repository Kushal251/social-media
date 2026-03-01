"use client"

import ImageUploader from "@/components/imageUploader"
import Loader from "@/src/utils/loader"
import { useState } from "react"
import { useEffect } from "react"

export default function EditProfileModal({ onClose, user, image: optimizedImage, onSuccess }) {
    const [name, setName] = useState(user?.name || "")
    const [username, setUsername] = useState(user?.username || "")
    const [bio, setBio] = useState(user?.bio || "");
    const [image, setImage] = useState(optimizedImage || "")
    const [selectedFile, setSelectedFile] = useState(null)
    const [imageRemoved, setImageRemoved] = useState(false)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    useEffect(() => {
        // Disable scroll
        document.body.style.overflow = "hidden"

        return () => {
            // Enable scroll when modal closes
            document.body.style.overflow = "auto"
        }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!name.trim()) {
            setError("Name is required")
            return
        }

        if (!bio.trim()) {
            setError("Bio is required")
            return
        }
        if (!username.trim()) {
            setError("Username is required")
            return
        }
        if (bio.length > 150) {
            setError("Bio must be under 150 characters")
            return
        }


        setLoading(true)

        try {
            let imageUrl = image

            // 🔥 Upload to Cloudinary only if new file selected
            if (selectedFile) {
                const signRes = await fetch("/api/upload/sign", {
                    method: "POST",
                })

                const { timestamp, signature, cloudName, apiKey, publicId } =
                    await signRes.json()


                const formData = new FormData()
                formData.append("file", selectedFile)
                formData.append("api_key", apiKey)
                formData.append("timestamp", timestamp)
                formData.append("signature", signature)
                formData.append("public_id", publicId)
                formData.append("overwrite", "true")


                const uploadRes = await fetch(
                    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                    {
                        method: "POST",
                        body: formData,
                    }
                )

                const uploadData = await uploadRes.json()
                imageUrl = uploadData.secure_url

            }

            // 🔥 Now update user
            const res = await fetch("/api/user/update", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    username,
                    bio,
                    image: imageRemoved ? null : imageUrl,
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || "Something went wrong")
            }

            alert("Profile updated successfully!");
            onSuccess()
            onClose()


        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false)
        }
    }





    return (
        <div className="fixed inset-0 z-50 flex  items-end sm:items-center justify-center  bg-black/60 backdrop-blur-sm">

            <div className="w-full min-w-[50vh] max-w-md rounded-2xl  max-sm:h-[80vh]  bg-[#12121A] border border-[#1E1E2A] p-6 shadow-2xl">

                <h2 className="text-xl font-semibold text-white mb-6">
                    Edit Profile
                </h2>
                {loading ? <Loader /> :
                    <>
                        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <ImageUploader
                                onSelect={(file) => {
                                    setSelectedFile(file)
                                    if (file === null) {
                                        setImageRemoved(true)
                                    } else {
                                        setImageRemoved(false)
                                    }
                                }}
                                image={image}
                            />


                            <input
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg bg-[#0B0B12] border border-[#1E1E2A] px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                            />
                            <input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full rounded-lg bg-[#0B0B12] border border-[#1E1E2A] px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                            />

                            <textarea
                                placeholder="Bio (max 150 chars)"
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                rows={5}

                                maxLength={150}
                                className="w-full rounded-lg bg-[#0B0B12] border border-[#1E1E2A] px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                            />
                            <div className="flex justify-end gap-3 pt-2">

                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2 rounded-lg text-gray-400 hover:text-white transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-5 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#A855F7] transition text-white font-medium shadow-lg disabled:opacity-50"
                                >
                                    {loading ? "Updating..." : "Save Changes"}
                                </button>

                            </div>
                        </form>
                    </>
                }

            </div>
        </div>
    )
}

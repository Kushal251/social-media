"use client"

import ImageUploader from "@/components/imageUploader"
import Loader from "@/src/utils/loader"
import axios from "axios"
import { set } from "date-fns"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useEffect } from "react"

export default function EditProfileModal({ user: userdata }) {
    const [name, setName] = useState(userdata?.name || "")
    const [username, setUsername] = useState(userdata?.username || "")
    const [bio, setBio] = useState(userdata?.bio || "");
    const [image, setImage] = useState(userdata?.image?.replace("/upload/", "/upload/w_300,h_300,c_fill,f_auto,q_auto/") || "")
    const [selectedFile, setSelectedFile] = useState(null)
    const [imageRemoved, setImageRemoved] = useState(false)
    const [collegeInfo, setCollegeInfo] = useState({
        college: userdata?.college || "",
        branch: userdata?.branch || "",
        year: userdata?.year || "",
    })
    // const [user, setUser] = useState(null)
    // const [userLoading, setUserLoading] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const router = useRouter()

    // const fetchUser = async () => {
    //     try {


    //         const res = await axios.get("/api/user/me")
    //         console.log(res);
    //         if (res.status !== 200) {

    //             throw new Error("Failed to fetch user data")

    //         }
    //         const data = res.data
    //         setUser(data)
    //     } catch (error) {
    //         console.error(error)


    //     } finally {
    //         setUserLoading(false)
    //     }
    // }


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
                    collegeInfo,
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || "Something went wrong")
            }

            router.push("/profile") // Redirect to profile page after successful update
            onClose()


        } catch (error) {
            setError(error.message)


        } finally {
            setLoading(false)
        }
    }





    return (
        <div className="flex  justify-center  bg-black/60 backdrop-blur-sm">

            <div className="w-full py-8 rounded-2xl flex flex-col sm:justify-center bg-[#12121A] border border-[#1E1E2A] px-6 shadow-2xl">
                <button onClick={() => router.back()} className="inline-flex items-center inline-block  gap-2 text-zinc-500 hover:text-white transition-colors mb-3 text-sm font-medium group active:scale-95  transition delay-75">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to Feed
                </button>

                <h2 className="text-xl sm:self-center  font-semibold text-white mb-6">
                    Edit Profile
                </h2>
                <div className="flex items-center justify-center mb-6">
                    {loading ? <Loader /> :
                        <>

                            <form onSubmit={handleSubmit} className="space-y-4 ">
                                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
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

                                <div className="mt-4 p-4 bg-[#0B0B12] border border-white/10 rounded-xl">
                                    <h3 className="text-sm font-semibold text-white mb-2">Additional Info (Optional)</h3>
                                    {/* add college name enum uit and soit */}
                                    <select value={collegeInfo.college} onChange={(e) => setCollegeInfo({ ...collegeInfo, college: e.target.value })} className="w-full bg-[#0B0B12] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-600 mt-4">
                                        <option value="">Select College</option>
                                        <option value="UIT">UIT</option>
                                        <option value="SOIT">SOIT</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {/* add college year 2022-current yer */}
                                    <select value={collegeInfo.year} onChange={(e) => setCollegeInfo({ ...collegeInfo, year: e.target.value })} className="w-full bg-[#0B0B12] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-600 mt-4">
                                        <option value="">Select Year</option>
                                        <option value="1st">1st Year</option>
                                        <option value="2nd">2nd Year</option>
                                        <option value="3rd">3rd Year</option>
                                        <option value="4th">4th Year</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {/* add branch */}
                                    <select value={collegeInfo.branch} onChange={(e) => setCollegeInfo({ ...collegeInfo, branch: e.target.value })} className="w-full bg-[#0B0B12] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-600 mt-4">
                                        <option value="">Select Branch</option>
                                        <option value="Soit">Soit</option>
                                        <option value="CSE">CSE</option>
                                        <option value="IT">IT</option>
                                        <option value="ECE">ECE</option>
                                        <option value="EX">EX</option>
                                        <option value="MECH">MECH</option>
                                        <option value="CIVIL">CIVIL</option>
                                        <option value="PCT">PCT</option>
                                        <option value="Other">Other Department</option>
                                    </select>



                                </div>


                                <div className="flex justify-end gap-3 pt-2">

                                    <button
                                        type="button"
                                        onClick={() => router.back()}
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
        </div>
    )
}

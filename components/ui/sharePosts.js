import React from 'react'
import { Bangers } from "next/font/google";
import { Anton } from "next/font/google"

const anton = Anton({
    weight: "400",
    subsets: ["latin"],
})
const bangers = Bangers({
    weight: "400",
    subsets: ["latin"],
})
export default function SharePosts({ post, shareRef }) {
    const getTextSize = (text) => {
        const length = text.length

        if (length < 80) return "text-3xl"
        if (length < 150) return "text-3xl"
        if (length < 280) return "text-xl"
        return "text-lg"
    }
    return (
        <div ref={shareRef} className={`${post.content.length > 200 ? "pl-5 pr-5 pt-5" : "pl-9 pr-9 pt-9"} w-[470px] max-h-[520px] bg-white flex flex-col justify-center`} >
            <div

                className=" pb-4 w-full rounded-3xl overflow-hidden   bg-zinc-950 border border-purple-500/20 shadow-2xl "
            >

                {/* header */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white text-center py-3">
                    <p className="text-lg font-extrabold uppercase tracking-wide mb-1">
                        {post.userHide ? "Someone" : post?.user?.name || "Someone"} posted this
                        {/* Someone posted this */}
                    </p>
                    <h1 className={`text-4xl font-bangers  tracking-wide ${bangers.className}`}>
                        {post.userHide ?  "Anonymously" :  "Publicly" }
                        {/* ANONYMOUSLY */}
                    </h1>

                </div>

                {/* body */}
                <div className="py-1 px-3 text-center flex flex-col justify-center  overflow-hidden">

                    <div className="flex  justify-center gap-2 ">

                        {post.showBranch && (
                            <span className="px-3 py-1 text-[16px] font-semibold rounded-full bg-purple-500/20 text-purple-300">
                                {post?.user?.branch}
                            </span>
                        )}

                        {post.showYear && (
                            <span className="px-3 py-1 text-nowrap text-[16px] font-semibold rounded-full bg-blue-500/20 text-blue-300">
                                {post?.user?.year} Year
                            </span>
                        )}

                    </div>
                    <p className={`${getTextSize(post.content)} font-extrabold text-gray-200 leading-relaxed`}>
                        {post.content}
                    </p>

                    <div className="text-3xl ">
                        {post.content.length > 180 ? "" : "💜"}
                    </div>

                </div>

                {/* footer */}
               

            </div>

            <div className='w-full text-center'>
                <span className="text-sm  text-gray-400">#unseenpost.me </span><br />
                <span className="text-sm  text-gray-400">Visit our website to share your own anonymous posts!</span>
            </div>
        </div>

    )
}

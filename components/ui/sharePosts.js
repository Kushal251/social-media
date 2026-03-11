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

        if (length < 80) return "text-2xl"
        if (length < 150) return "text-xl"
        if (length < 250) return "text-lg"
        return "text-lg"
    }
    return (
        <div ref={shareRef} className='p-8 w-[470px] max-h-[520px] bg-white flex justify-center'>
            <div

                className=" w-full rounded-3xl overflow-hidden   bg-zinc-950 border border-purple-500/20 shadow-2xl "
            >

                {/* header */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white text-center py-3">
                    <p className="text-lg font-extrabold uppercase tracking-wide mb-1">
                        Someone posted this
                    </p>
                    <h1 className={`text-4xl font-bangers  tracking-wide ${bangers.className}`}>
                        ANONYMOUSLY
                    </h1>

                </div>

                {/* body */}
                <div className="py-1 px-3 text-center flex flex-col justify-center  overflow-hidden">

                    <div className="flex  justify-center gap-2 mb-3">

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
                      {post.content.length > 180 ? <div>
                        <span className="text-sm text-gray-400">#unseenpost.me </span><br />
                       
                      </div> : "💜"}
                    </div>

                </div>

                {/* footer */}
                <div className={` ${post.content.length > 180 ? 'hidden' : 'text-center'} font-bold pb-6 text-purple-400 `}>
                    Got something to say? <br />
                    Post anonymously on <br />
                    <span className={`font-extrabold ${anton.className}`}> unseenpost.me </span>
                </div>

            </div>
        </div>

    )
}

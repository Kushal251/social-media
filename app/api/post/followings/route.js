import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getViewerFollowingIds } from "@/src/lib/follow"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
import { comment } from "postcss"

export async function GET(req) {
    try {
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) {
            return new NextResponse(
                JSON.stringify({ error: "Unauthorized" }),
                { status: 401 }
            )
        }
        const followingIds = await getViewerFollowingIds(session.user.id)

        if (followingIds.length === 0) {
            return new NextResponse(
                JSON.stringify({ posts: [] }),
                { status: 200 }
            )
        }

        const posts = await prisma.post.findMany({
            where: {
                userId: { in: followingIds },
                createdAt: { gte: sevenDaysAgo }
            },
            include: {
                reactions: {
                    where: { userId: session.user.id }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        username: true,
                        image: true,
                        college: true,
                        branch: true,
                        year: true
                    }
                },
                _count: {
                    select: {
                        comments: true
                    }
                }
            }
        })
        const sortedPosts = posts.sort((a, b) => {

            const aLiked = a.reactions.length > 0 && a.reactions[0].type === "LIKE"
            const bLiked = b.reactions.length > 0 && b.reactions[0].type === "LIKE"

            // 1️⃣ Viewer liked posts go down
            if (aLiked !== bLiked) {
                return aLiked ? 1 : -1
            }

            // 2️⃣ Newer posts first
            if (a.createdAt !== b.createdAt) {
                return b.createdAt.getTime() - a.createdAt.getTime()
            }

            // 3️⃣ More likes first
            return b.likes - a.likes
        })
        const formatted = sortedPosts.map(post => {
            let userData = post.user

            if (post.userHide) {
                const anon = generateAnonymousIdentity(post.id)
                userData = {
                    id: post.user.id,
                    name: anon.name,
                    username: anon.username,
                    image: anon.image,
                    college: post.showCollege ? post.user.college : null,
                    branch: post.showBranch ? post.user.branch : null,
                    year: post.showYear ? post.user.year : null,
                }
            }


            return {
                ...post,
                user: userData,
                userReaction: session.user.id ? post.reactions[0]?.type || null : null,
                reactions: undefined
            }
        })

        return new NextResponse(
            JSON.stringify({ posts: formatted }),
            { status: 200 }
        )

    } catch (error) {
        console.error("Error fetching feed posts:", error)
        return new NextResponse(
            JSON.stringify({ error: "Failed to fetch feed posts" }),
            { status: 500 }
        )

    }

}
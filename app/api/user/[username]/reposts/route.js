import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req, context) {
    try {
        const { username } = await context.params
        const { searchParams } = new URL(req.url)
        const page = parseInt(searchParams.get("page") || "0")

        const session = await getServerSession(authOptions)
        const viewerId = session?.user?.id || null

        const user = await prisma.user.findUnique({
            where: { username },
            select: { id: true }
        })

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        const reposts = await prisma.repost.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" },
            take: 15,
            skip: page * 10,
            include: {
                post: {
                    include: {
                        reactions: viewerId
                            ? {
                                where: { userId: viewerId },
                                select: { type: true }
                            }
                            : false,

                        reposts: viewerId
                            ? {
                                where: { userId: viewerId },
                                select: { id: true }
                            }
                            : false,

                        _count: {
                            select: {
                                comments: true,
                            }
                        },

                        user: {
                            select: {
                                name: true,
                                username: true,
                                image: true
                            }
                        }
                    }
                }
            }
        })

        // 🔥 flatten posts
        const formatted = reposts.map(r => {
            let userData = r.post.user
            const isOwner = session?.user?.id === r.post.userId;
            const post = r.post

            const userReaction =
                post.reactions && post.reactions[0]
                    ? post.reactions[0].type
                    : null
            let sefepost = post
            if (post.userHide) {
                userData = {
                    name: post.anonName,
                    username: post.anonUsername,
                    image: post.anonImage
                }
                sefepost = {
                    ...post,
                    userId: undefined,
                }
            }

            return {
                ...sefepost,
                user: userData,
                isOwner: isOwner,
                userReaction,
                reactions: undefined,
                reposts: undefined,
                isReposted: viewerId ? post.reposts.length > 0 : false,

                // optional 👇
                repostedAt: r.createdAt
            }
        })

        return NextResponse.json({ posts: formatted })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
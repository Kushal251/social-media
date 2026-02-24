import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req, context) {
    try {
        const { searchParams } = new URL(req.url)
        const page = parseInt(searchParams.get("page") || "0")
        const { username } = await context.params

        const session = await getServerSession(authOptions)

        let viewerId = null
        if (session?.user?.email) {
            const viewer = await prisma.user.findUnique({
                where: { email: session.user.email }
            })
            viewerId = viewer?.id
        }
        const user = await prisma.user.findUnique({
            where: { username }
        })
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }
        const posts = await prisma.post.findMany({
            where: { userId: user.id, userHide: false },
            take: 10,
            skip: page * 10,
            orderBy: { createdAt: "desc" },
            include: {
                reactions: true,
                comments: {
                    select: {
                        id: true
                    }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        username: true,
                        image: true
                    }
                }
            }
        })
        const totalPosts = await prisma.post.count({
            where: { userId: user.id }
        })
        const totalanonymousPosts = await prisma.post.count({
            where: { userId: user.id, userHide: true }
        })
        const formatted = posts.map(post => {
            const userReaction = post.reactions.find(r => r.userId === viewerId)?.type || null
            return {
                ...post,
                userReaction,
                reactions: undefined
            }
        }
        )

        return NextResponse.json({ posts: formatted, totalPosts, totalanonymousPosts })

    }
    catch (error) {
        console.error("Error fetching user posts:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}

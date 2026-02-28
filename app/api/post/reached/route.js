import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
        const posts = await prisma.post.findMany({
            where: { userId: session.user.id },
            select: {
                id: true,
                content: true,
                likes: true,
                dislikes: true,
                createdAt: true,
                userHide: true,
            }

        })
        const now = new Date()

        const scoredPosts = posts.map(post => {
            const daysOld =
                (now - new Date(post.createdAt)) / (1000 * 60 * 60 * 24)

            const baseScore =
                post.likes - (post.dislikes * 0.5)

            const finalScore =
                baseScore/ (1+daysOld )

            return {
                ...post,
                finalScore
            }
        })
        scoredPosts.sort((a, b) => a.finalScore - b.finalScore)

        return NextResponse.json({ posts: scoredPosts })
    } catch (error) {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
    }
}
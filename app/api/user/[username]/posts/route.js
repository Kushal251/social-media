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

        let viewerId = session?.user?.id || null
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
                reactions: viewerId
                    ? { where: { userId: viewerId }, select: { type: true } }
                    : false,

                reposts: viewerId
                    ? {
                        where: { userId: viewerId },
                        select: { id: true }
                    }
                    : false,

                _count: {
                    select: { comments: true }
                },

                user: {
                    select: {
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
            const userReaction = post.reactions && post.reactions[0]
                ? post.reactions[0].type
                : null
       
            
            return {
                ...post,
                userReaction,
                reactions: undefined,
                reposts: undefined,
                isReposted: viewerId ? post.reposts.length > 0 : false
            }
        }
        )
         console.log("formateded", formatted);
         
        return NextResponse.json({ posts: formatted, totalPosts, totalanonymousPosts })

    }
    catch (error) {
        console.error("Error fetching user posts:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}

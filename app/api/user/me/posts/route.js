import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url)
        const page = parseInt(searchParams.get("page") || "0")
        const anonymous = searchParams.get("anonymous") === "true"

        const session = await getServerSession(authOptions)

        let userId = null
        if (session?.user?.email) {
            const user = await prisma.user.findUnique({
                where: { email: session.user.email }
            })
            userId = user?.id
        }

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const whereCondition = {
            userId,
            ...(anonymous ? { userHide: true } : {})
        }

        const [posts, totalPosts] = await Promise.all([
            prisma.post.findMany({
                where: whereCondition,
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
            }),
            prisma.post.count({
                where: whereCondition
            })
        ])
        const formatted = posts.map(post => {
            let userData = post.user
            const isOwner = session?.user?.id === post.userId;
            const userReaction =
                post.reactions.find(r => r.userId === userId)?.type || null

            if (post.userHide) {
               
                const anon = generateAnonymousIdentity(post.id)
                userData = {
                    id: `anon-${post.id}`,
                    name: anon.name,
                    username: anon.username,
                    image: anon.image
                }
            }


            return {
                ...post,
                isOwner: isOwner,
                user: userData,
                userReaction,
                reactions: undefined
            }
        })

        

        return NextResponse.json({
            posts: formatted,
            totalPosts
        })
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch posts" },
            { status: 500 }
        )
    }
}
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
                    reactions: userId ? { where: { userId }, select: { type: true } } : false,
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
            }),
            prisma.post.count({
                where: whereCondition
            })
        ])
        
        const formatted = posts.map(post => {
            let userData = post.user
            const isOwner = session?.user?.id === post.userId;
            const userReaction = post.reactions && post.reactions[0] ? post.reactions[0].type : null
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
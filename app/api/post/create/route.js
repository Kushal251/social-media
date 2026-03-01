import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"


export async function POST(req) {
    try {
        const session = await getServerSession(authOptions)

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { content, anonymous } = await req.json()
        if (!content || content.length < 6) {
            return NextResponse.json({ error: "Too short" }, { status: 400 })
        }

        if (content.length > 700) {
            return NextResponse.json({ error: "Max 700 characters" }, { status: 400 })
        }
        // Count existing posts
        const postCount = await prisma.post.count({
            where: { userId: session.user.id }
        })

        if (postCount >= 50) {
            return NextResponse.json(
                {
                    error: "LIMIT_REACHED",
                    message: "You have reached the maximum number of posts allowed (50). Please delete some posts to create new ones."
                },
                { status: 403 }
            )
        }


        const post = await prisma.post.create({
            data: {
                content,
                userId: session.user.id,
                userHide: anonymous,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        username: true,
                        image: true,
                    },
                },
            },
        })

        let safePost = post

        if (post.userHide) {
            const fakeUser = generateAnonymousIdentity()
             const isOwner = session?.user?.id === post.userId;
            safePost = {
                ...post,
                userId: undefined,
                user: fakeUser,
                isOwner: isOwner
            }
        }else {
            safePost = {
                ...post,
                isOwner: session?.user?.id === post.userId
            }
        }
        await prisma.user.update({
            where: { id: session.user.id },
            data: { lastActiveAt: new Date() }
        })
        return NextResponse.json(safePost)

    } catch (error) {
        console.error("POST CREATE ERROR:", error)
        return NextResponse.json({ error: "Server error" }, { status: 500 })
    }

}

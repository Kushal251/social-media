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

            safePost = {
                ...post,
                user: fakeUser,
            }
        }

        return NextResponse.json(safePost)

    } catch (error) {
        console.error("POST CREATE ERROR:", error)
        return NextResponse.json({ error: "Server error" }, { status: 500 })
    }

}

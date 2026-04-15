// reposty route for posts
import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
export async function POST(req, context) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
        const { postId } = await context.params
        const userId = session?.user?.id
        // /api/repost/toggle

        const existing = await prisma.repost.findUnique({
            where: {
                userId_postId: {
                    userId,
                    postId
                }
            }
        })

        if (existing) {
            // UNDO repost
            await prisma.repost.delete({ where: { id: existing.id } })

            await prisma.post.update({
                where: { id: postId },
                data: { repostCount: { decrement: 1 } }
            })

            return NextResponse.json({ reposted: false })
        } else {
            // CREATE repost
            await prisma.repost.create({
                data: { userId, postId }
            })

            await prisma.post.update({
                where: { id: postId },
                data: { repostCount: { increment: 1 } }
            })

            return NextResponse.json({ reposted: true })
        }


    } catch (error) {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
    }
}

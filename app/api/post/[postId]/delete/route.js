import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function DELETE(req, context) {
    try {
        const { postId } = await context.params
        const session = await getServerSession(authOptions)
        if (!session?.user?.email) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            )
        }
        const user = await prisma.user.findUnique({
            where: { email: session.user.email }
        })
        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            )
        }
        const post = await prisma.post.findUnique({
            where: { id: postId }
        })

        if (!post) {
            return NextResponse.json(
                { error: "Post not found" },
                { status: 404 }
            )
        }

        if (post.userId !== user.id) {
            return NextResponse.json(
                { error: "Unauthorized to delete this post" },
                { status: 403 }
            )
        }

        await prisma.post.delete({
            where: { id: postId }
        })

        return NextResponse.json({ message: "Post deleted successfully" })

    } catch (error) {
        return NextResponse.json(
            { error: "An error occurred while deleting the post" },
            { status: 500 }
        )

    }

}
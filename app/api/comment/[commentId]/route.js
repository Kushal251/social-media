import { getServerSession } from "next-auth/next"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { NextResponse } from "next/server"
export async function DELETE(req, context) {    
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
        const { commentId } = await context.params
        const user = await prisma.user.findUnique({
            where: { email: session.user.email }
        })
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }
        const comment = await prisma.comment.findUnique({
            where: { id: commentId }
        })
        if (!comment) {
            return NextResponse.json({ error: "Comment not found" }, { status: 404 })
        }
        if (comment.userId !== user.id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 })
        }   
        await prisma.comment.delete({
            where: { id: comment.id }
        })
        return NextResponse.json({ message: "Comment deleted" })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}


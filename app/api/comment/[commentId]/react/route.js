import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { NextResponse } from "next/server"
export async function POST(req, context) {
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

    await prisma.$transaction(async (tx) => {

      const existing = await tx.commentReaction.findUnique({
        where: {
          userId_commentId: {
            userId: user.id,
            commentId
          }
        }
      })

      if (existing) {
        await tx.commentReaction.delete({
          where: {
            userId_commentId: {
              userId: user.id,
              commentId
            }
          }
        })

        await tx.comment.update({
          where: { id: commentId },
          data: {
            likeCount: { decrement: 1 }
          }
        })

        return
      }

      await tx.commentReaction.create({
        data: {
          userId: user.id,
          commentId,
          like: true
        }
      })

      await tx.comment.update({
        where: { id: commentId },
        data: {
          likeCount: { increment: 1 }
        }
      })
    })

    return NextResponse.json({ message: "Reaction toggled" })

  } catch (error) {
    console.error("Error handling comment reaction:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
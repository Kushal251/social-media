import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"

export async function POST(req, context) {
  try {
    const { postId } = await context.params
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!postId) {
      return NextResponse.json({ error: "Invalid Post ID" }, { status: 400 })
    }

    const { type } = await req.json()

    if (!["LIKE", "DISLIKE"].includes(type)) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const result = await prisma.$transaction(async (tx) => {
      const existing = await tx.postReaction.findUnique({
        where: {
          userId_postId: {
            userId: user.id,
            postId
          }
        }
      })

      if (!existing) {
        await tx.postReaction.create({
          data: { userId: user.id, postId, type }
        })

        await tx.post.update({
          where: { id: postId },
          data: {
            likes: type === "LIKE" ? { increment: 1 } : undefined,
            dislikes: type === "DISLIKE" ? { increment: 1 } : undefined
          }
        })
      }

      else if (existing.type === type) {
        await tx.postReaction.delete({
          where: { id: existing.id }
        })

        await tx.post.update({
          where: { id: postId },
          data: {
            likes: type === "LIKE" ? { decrement: 1 } : undefined,
            dislikes: type === "DISLIKE" ? { decrement: 1 } : undefined
          }
        })
      }

      else {
        await tx.postReaction.update({
          where: { id: existing.id },
          data: { type }
        })

        await tx.post.update({
          where: { id: postId },
          data: {
            likes: type === "LIKE"
              ? { increment: 1 }
              : { decrement: 1 },
            dislikes: type === "DISLIKE"
              ? { increment: 1 }
              : { decrement: 1 }
          }
        })
      }

      const updatedPost = await tx.post.findUnique({
        where: { id: postId }
      })

      const updatedReaction = await tx.postReaction.findUnique({
        where: {
          userId_postId: {
            userId: user.id,
            postId
          }
        }
      })

      return {
        likes: updatedPost.likes,
        dislikes: updatedPost.dislikes,
        userReaction: updatedReaction?.type || null
      }
    })

    return NextResponse.json(result)

  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
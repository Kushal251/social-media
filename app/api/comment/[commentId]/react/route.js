import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { NextResponse } from "next/server"
import { sendPushToUser } from "@/src/lib/push/sendPushToUser"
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

    const result = await prisma.$transaction(async (tx) => {
      let pushRecipientId = null;
      const comment = await tx.comment.findUnique({
        where: { id: commentId }
      })
        if (!comment) {
          throw new Error("Comment not found")
        }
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

        return { message: "Reaction removed" }
      }

      let commentReaction;

      try {
        
        commentReaction = await tx.commentReaction.create({
          data: {
            userId: user.id,
            commentId,
            like: true
          }
        });
      } catch (error) {
        if (error.code === "P2002") {
          // Another request already created it
          return { message: "Already reacted" };
        }
        throw error;
      }
      // when someone likes a comment, crate a notification for the comment owner



      await tx.comment.update({
        where: { id: commentId },
        data: {
          likeCount: { increment: 1 }
        }
      })
      if (comment && comment.userId !== user.id) {
        // if notification is already there for this user and this comment, then do not create another one
        const existingNotification = await tx.notification.findFirst({
          where: {  
            type: "LIKE_COMMENT",
            receiverId: comment.userId,
            senderId: user.id,
            commentId: comment.id
          }
        })
        if (existingNotification) {
          return { message: "Reaction added", userReaction: commentReaction.like };
        }
        await tx.notification.create({
          data: {
            type: "LIKE_COMMENT",
            receiverId: comment.userId,
            senderId: user.id,
            commentId: comment.id
          }
        })
        pushRecipientId = comment.userId;

      }
      return { message: "Reaction added", userReaction: commentReaction.like, pushRecipientId }
    })

    if (result.pushRecipientId) {
      await sendPushToUser(result.pushRecipientId, {
        title: "New Like",
        body: `someone reacted to your comment`,
        data: { type: "LIKE_COMMENT", commentId }
      })
    }

    return NextResponse.json({ message: "Reaction toggled", ...result })

  } catch (error) {
    console.error("Error handling comment reaction:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
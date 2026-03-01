import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { prisma } from "@/prisma/lib/prisma"
import { sendPushToUser } from "@/src/lib/push/sendPushToUser"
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
      let pushRecipientId= null;
      const post = await tx.post.findUnique({
        where: { id: postId }
      })
      const existing = await tx.postReaction.findUnique({
        where: {
          userId_postId: {
            userId: user.id,
            postId
          }
        }
      })
      // If no existing reaction, create one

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
        // Create notification for post owner if it's a like and not liking own post
        if (
          type === "LIKE" &&
          post.userId !== user.id
        ) {
          const alreadyNotified = await tx.notification.findFirst({
            where: {
              type: "LIKE_POST",
              senderId: user.id,
              receiverId: post.userId,
              postId
            }
          })

          if (!alreadyNotified) {
            await tx.notification.create({
              data: {
                type: "LIKE_POST",
                receiverId: post.userId,
                senderId: user.id,
                postId
              }
            })
            pushRecipientId = post.userId;

          }
        }

      }
      //  If same reaction exists, remove it (toggle off)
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
      // If different reaction exists, update it (switch reaction)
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
        // Create notification for post owner if it's a like and not liking own post
        if (
          type === "LIKE" &&
          post.userId !== user.id
        ) {
          const alreadyNotified = await tx.notification.findFirst({
            where: {
              type: "LIKE_POST",
              senderId: user.id,
              receiverId: post.userId,
              postId
            }
          })

          if (!alreadyNotified) {
            await tx.notification.create({
              data: {
                type: "LIKE_POST",
                receiverId: post.userId,
                senderId: user.id,
                postId
              }
            })
            pushRecipientId = post.userId;
            
          }
        }
      }
      // Fetch updated post and reaction to return new counts and user reaction status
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
      });


      return {
        likes: updatedPost.likes,
        dislikes: updatedPost.dislikes,
        userReaction: updatedReaction?.type || null,
         pushRecipientId
      }
    })

    if (result.pushRecipientId) {
      await sendPushToUser(result.pushRecipientId, {
        title: "New Like!",
        body: `someone liked your post!`
      })
    }
    return NextResponse.json(result)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
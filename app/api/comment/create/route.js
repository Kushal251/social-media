import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
import { sendPushToUser } from "@/src/lib/push/sendPushToUser"
export async function POST(req) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.email) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            )
        }

        const { postId, content, parentId } = await req.json()
        if (parentId) {
            const parent = await prisma.comment.findUnique({ where: { id: parentId } })

            if (parent.parentId) {
                return NextResponse.json(
                    { error: "Cannot reply to a reply" },
                    { status: 400 }
                )
            }
        }
        if (!content || !content.trim()) {
            return NextResponse.json(
                { error: "Content cannot be empty" },
                { status: 400 }
            )
        }
        if (content.length > 150) {
            return NextResponse.json(
                { error: "Content exceeds maximum length of 150 characters" },
                { status: 400 }
            )
        }
        if (content.length < 3) {
            return NextResponse.json(
                { error: "Content must be at least 3 characters long" },
                { status: 400 }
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
        const userCommentCount = await prisma.comment.count({
            where: { userId: user.id }
        })

        if (userCommentCount >= 100) {
            const worstComment = await prisma.comment.findFirst({
                where: { userId: user.id },
                orderBy: [
                    { likeCount: "asc" },      // lowest likes first
                    { createdAt: "asc" }       // oldest first
                ]
            })

            if (worstComment) {
                await prisma.comment.delete({
                    where: { id: worstComment.id }
                })
            }
        }
        const comment = await prisma.$transaction(async (tx) => {

            const count = await tx.comment.count({
                where: { userId: user.id }
            })

            if (count >= 100) {
                const worst = await tx.comment.findFirst({
                    where: { userId: user.id },
                    orderBy: [
                        { likeCount: "asc" },
                        { createdAt: "asc" }
                    ]
                })

                if (worst) {
                    await tx.comment.delete({
                        where: { id: worst.id }
                    })
                }
            }

            const parent = parentId
                ? await tx.comment.findUnique({ where: { id: parentId } })
                : null

            // ✅ FIRST create comment
            const newComment = await tx.comment.create({
                data: {
                    content,
                    postId: post.id,
                    userId: user.id,
                    parentId: parentId || null
                },
                include: {
                    user: true,
                    replies: {
                        include: { user: true },
                        orderBy: { createdAt: "desc" }
                    }
                }
            })
            // 🔔 Create notification for post owner if it's a new comment (not a reply) and not commenting on own post
            if (post.userId !== user.id) {
                await tx.notification.create({
                    data: {
                        type: "COMMENT",
                        receiverId: post.userId,
                        senderId: user.id,
                        postId: post.id,
                        commentId: newComment.id
                    }
                })
                await sendPushToUser(post.userId, {
                    title: "New Comment!",
                    body: `someone commented on your post!`
                })
            }




            // 🔔 Case 2: Reply → Notify Comment Owner
            if (parent && parent.userId !== user.id) {
                await tx.notification.create({
                    data: {
                        type: "COMMENT",
                        receiverId: parent.userId,
                        senderId: user.id,
                        postId: post.id,
                        commentId: newComment.id
                    }
                })
                await sendPushToUser(parent.userId, {
                    title: "New Reply!",
                    body: `someone replied to your comment!`
                })
            }

            return newComment
        })

        await prisma.user.update({
            where: { id: user.id },
            data: { lastActiveAt: new Date() }
        })

        return NextResponse.json(comment, { status: 201 })
    } catch (error) {
        console.error("Error creating comment:", error)
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        )
    }
}
import { prisma } from "@/prisma/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/src/lib/auth"
import { NextResponse } from "next/server"

export async function POST(req, context) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const userId = session?.user?.id
  const {postId} = await context.params;

  const { reason, message } = await req.json()

  try {
    // duplicate report prevent
    const existing = await prisma.report.findUnique({
      where: {
        userId_postId: {
          userId,
          postId
        }
      }
    })

    if (existing) {
      return NextResponse.json({ error: "Already reported" }, { status: 400 })
    }

    // create report + update post
    const result = await prisma.$transaction(async (tx) => {
      await tx.report.create({
        data: {
          userId,
          postId,
          reason,
          message
        }
      })

      const post = await tx.post.update({
        where: { id: postId },
        data: {
          reportCount: { increment: 1 }
        }
      })

      let newStatus = post.status

      if (post.reportCount >= 4 && post.reportCount < 7) {
        newStatus = "WARNING"
      }

      if (post.reportCount >= 6) {
        newStatus = "UNDER_REVIEW"
      }

      await tx.post.update({
        where: { id: postId },
        data: {
          status: newStatus,
        }
      })

      return post
    })

    return NextResponse.json({ success: true })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}
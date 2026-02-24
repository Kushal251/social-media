import { prisma } from "@/prisma/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req, context) {
  const { commentId } = await context.params

  const comment = await prisma.comment.findUnique({
    where: { id: commentId }
  })
    if (!comment) {
        return NextResponse.json({ error: "Comment not found" }, { status: 404 })
    }
  const replies = await prisma.comment.findMany({
    where: {
      parentId: commentId
    },
    include: {
      user: true
    },
    orderBy: {
      createdAt: "desc"
    }
  })

  return NextResponse.json(replies)
}
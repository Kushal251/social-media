import { prisma } from "@/prisma/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

export async function GET(
  req,
  context
) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || null;
    const { threadId } = await context.params;
    

    const [parentComment, replies] = await Promise.all([
      prisma.comment.findUnique({
        where: { id: threadId },
        select: {
          id: true,
          content: true,
          createdAt: true,
          userId: true,
          likeCount: true,
          user: {
            select: {
              username: true,
              image: true,
            },
          },
          _count: { select: { replies: true } },
          reactions: userId
            ? { where: { userId }, select: { like: true } }
            : false,
        },
      }),

      prisma.comment.findMany({
        where: { parentId: threadId },
        orderBy: { createdAt: "desc" },
        take: 20,
        select: {
          id: true,
          content: true,
          createdAt: true,
          userId: true,
          likeCount: true,
          user: {
            select: {
              username: true,
              image: true,
            },
          },
          _count: { select: { replies: true } },
          reactions: userId
            ? { where: { userId }, select: { like: true } }
            : false,
        },
      }),
    ]);

    if (!parentComment) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });
    }

    const formattedParentComment = {
      ...parentComment,
      liked: parentComment.reactions?.[0]?.like || null,
      reactions: undefined,
    };

    const formattedReplies = replies.map((reply) => ({
      ...reply,
      liked: reply.reactions?.[0]?.like || null,
      reactions: undefined,
    }));

    return NextResponse.json({
      parentComment: formattedParentComment,
      replies: formattedReplies,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
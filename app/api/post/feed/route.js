import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getViewerFollowingIds } from "@/src/lib/follow"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
  const page = parseInt(searchParams.get("page") || "0")
  const take = 50

  const session = await getServerSession(authOptions)

  let userId = session?.user?.id || null

  const posts = await prisma.post.findMany({
    take,
    skip: page * take,
    where: {
      createdAt: {
        gte: tenDaysAgo
      }
    },
    orderBy: [
      { createdAt: "desc" },
      { likes: "desc" }
    ],
    include: {
      reactions: userId ? { where: { userId } } : false,
      comments: { select: { id: true } },
      user: {
        select: {
          id: true,
          name: true,
          username: true,
          image: true,

        }
      }
    }
  })
  const sortedPosts = posts.sort((a, b) => {
    const now = Date.now()

    const aHours = (now - a.createdAt.getTime()) / 3600000
    const bHours = (now - b.createdAt.getTime()) / 3600000

    const aScore = (a.likes - (a.dislikes * 0.5)) / (1 + aHours)
    const bScore = (b.likes - (b.dislikes * 0.5)) / (1 + bHours)

    return bScore - aScore
  })
  const formatted = sortedPosts.map(post => {
    let userData = post.user

    if (post.userHide) {
      const anon = generateAnonymousIdentity(post.id)
      userData = {
        id: `anon-${post.id}`,
        name: anon.name,
        username: anon.username,
        image: anon.image
      }
    }

    const isOwner = session?.user?.id === post.userId;
    return {
      ...post,
      user: userData,
      userId: undefined,
      userReaction: userId ? post.reactions[0]?.type || null : null,
      reactions: undefined,
      isOwner
    }
  })

  const viewerFollowingIds = await getViewerFollowingIds(userId);
  


  return NextResponse.json({
    posts: formatted,
    viewerFollowingIds
  })
}
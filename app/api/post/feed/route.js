import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const tenDaysAgo = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000)
  const page = parseInt(searchParams.get("page") || "0")
  const take = 20

  const session = await getServerSession(authOptions)

  let userId = session?.user?.id || null

  const posts = await prisma.post.findMany({
    take,
    skip: page * take,
    // where: {
    //   createdAt: {
    //     gte: tenDaysAgo
    //   }
    // },
    orderBy: [
      { createdAt: "desc" },
      { likes: "desc" },
      { dislikes: "asc" },
    ],
    select: {
      id: true,
      content: true,
      createdAt: true,
      likes: true,
      dislikes: true,
      userHide: true,
      anonName: true,
      anonUsername: true,
      anonImage: true,
      userId: true,
      showCollege: true,
      showBranch: true,
      showYear: true,
      repostCount: true,
      user: {
        select: {
          name: true,
          username: true,
          image: true,
          college: true,
          branch: true,
          year: true

        }
      },
      _count: {
        select: { comments: true }
      },
      reactions: userId
        ? { where: { userId }, select: { type: true } }
        : false,

      reposts: userId
        ? {
          where: { userId },
          select: { id: true }
        }
        : false,
    },


  })
  // const sortedPosts = posts.sort((a, b) => {
  //   const now = Date.now()

  //   const aHours = (now - a.createdAt.getTime()) / 3600000
  //   const bHours = (now - b.createdAt.getTime()) / 3600000

  //   const aScore = (a.likes - (a.dislikes * 0.5)) / (1 + aHours)
  //   const bScore = (b.likes - (b.dislikes * 0.5)) / (1 + bHours)

  //   return bScore - aScore
  // })
  const formatted = posts.map(post => {
    let userData = post.user
    const isOwner = userId === post.userId;
    if (post.userHide) {

      userData = {
        name: post.anonName,
        username: post.anonUsername,
        image: post.anonImage,
        college: post.showCollege ? post.user.college : null,
        branch: post.showBranch ? post.user.branch : null,
        year: post.showYear ? post.user.year : null,
      }
    }


    return {
      ...post,
      user: userData,
      userId: undefined,
      userReaction: userId ? post.reactions[0]?.type || null : null,
      reactions: undefined,
       reposts: undefined,
      isOwner,
      isReposted: userId ? post.reposts.length > 0 : false,
    }
  })



  return NextResponse.json({
    posts: formatted,

  })
}
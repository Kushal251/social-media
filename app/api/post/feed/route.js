import { prisma } from "@/prisma/lib/prisma"
import { authOptions } from "@/src/lib/auth"
import { generateAnonymousIdentity } from "@/src/utils/anonymousIdentity"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
    
  const page = parseInt(searchParams.get("page") || "0")
  const take = 50

  const session = await getServerSession(authOptions)

  let userId = session?.user?.id || null
  
  const posts = await prisma.post.findMany({
    take,
    skip: page * take,
    orderBy:  { createdAt: "desc" },
    include: {
      reactions: userId ? { where: { userId } } : false,
      comments: { select: { id: true } },
      user: {
        select: {
          id: true,
          name: true,
          username: true,
          image: true
        }
      }
    }
  })

  const formatted = posts.map(post => {
    let userData = post.user

    if (post.userHide) {
      const anon = generateAnonymousIdentity(post.id)
      userData = {
        id: post.user.id,
        name: anon.name,
        username: anon.username,
        image: anon.image
      }
    }

    return {
      ...post,
      user: userData,
      userReaction: userId ? post.reactions[0]?.type || null : null,
      reactions: undefined
    }
  })
  
     

  return NextResponse.json(
  formatted
  )
}